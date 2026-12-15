using Making.Api.Common.Errors;
using Making.Api.Infrastructure.Database;
using Making.Api.Modules.Auth.Dtos;
using Making.Api.Modules.Auth.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace Making.Api.Modules.Auth.Services;

public sealed class AuthService(AppDbContext db, TimeProvider timeProvider, IPasswordHasher<User> passwordHasher, TokenService tokenService)
{
    private static readonly string DummyPasswordHash =
        new PasswordHasher<User>().HashPassword(new User(), "dummy-password-for-timing");

    public async Task<UserResponse> RegisterAsync(RegisterRequest request, CancellationToken token)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        if (await db.Users.AnyAsync(u => u.Email == email, token))
        {
            throw new ConflictException(ErrorCodes.Auth.EmailTaken);
        }

        var user = new User
        {
            FirstName = request.FirstName,
            LastName = request.LastName,
            Email = email,
            Role = UserRole.Customer,
            CreatedAt = timeProvider.GetUtcNow().UtcDateTime
        };

        user.PasswordHash = passwordHasher.HashPassword(user, request.Password);

        db.Users.Add(user);
        await db.SaveChangesAsync(token);

        return ToUserResponse(user);
    }

    public async Task<LoginResult> LoginAsync(LoginRequest request, CancellationToken token)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var user = await db.Users.FirstOrDefaultAsync(u => u.Email == email, token);

        if (user is null)
        {
            passwordHasher.VerifyHashedPassword(new User(), DummyPasswordHash, request.Password);
            throw new UnauthorizedException(ErrorCodes.Auth.InvalidCredentials);
        }

        var result = passwordHasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);

        if (result == PasswordVerificationResult.Failed)
        {
            throw new UnauthorizedException(ErrorCodes.Auth.InvalidCredentials);
        }

        if (result == PasswordVerificationResult.SuccessRehashNeeded)
        {
            user.PasswordHash = passwordHasher.HashPassword(user, request.Password);
        }

        var tokens = await CreateSessionAsync(user, request.RememberMe, familyId: Guid.NewGuid(), token);
        return new LoginResult(ToUserResponse(user), tokens);
    }

    public async Task<AuthTokens> RefreshAsync(string refreshToken, CancellationToken token)
    {
        var tokenHash = tokenService.HashToken(refreshToken);
        var session = await db.RefreshSessions
            .Include(rs => rs.User)
            .Where(rs => rs.TokenHash == tokenHash)
            .FirstOrDefaultAsync(token) ?? throw new UnauthorizedException(ErrorCodes.Auth.SessionExpired);

        if (session.ExpiresAt < timeProvider.GetUtcNow().UtcDateTime)
        {
            throw new UnauthorizedException(ErrorCodes.Auth.SessionExpired);
        }

        if (session.RevokedAt != null)
        {
            await db.RefreshSessions.Where(rs => rs.FamilyId == session.FamilyId)
                .ExecuteUpdateAsync(setters => setters.SetProperty(
                    rs => rs.RevokedAt, timeProvider.GetUtcNow().UtcDateTime
                ), token);

            throw new UnauthorizedException(ErrorCodes.Auth.SessionExpired);
        }

        session.RevokedAt = timeProvider.GetUtcNow().UtcDateTime;
        return await CreateSessionAsync(session.User, session.RememberMe, session.FamilyId, token);
    }

    public async Task LogoutAsync(string? refreshToken, CancellationToken token)
    {
        if (refreshToken == null) return;

        var tokenHash = tokenService.HashToken(refreshToken);
        await db.RefreshSessions.Where(rs => rs.TokenHash == tokenHash && rs.RevokedAt == null)
            .ExecuteUpdateAsync(setters => setters.SetProperty(
                rs => rs.RevokedAt, timeProvider.GetUtcNow().UtcDateTime
            ), token);
    }

    public async Task<UserResponse> GetCurrentUserAsync(Guid userId, CancellationToken token)
    {
        var user = await db.Users
            .AsNoTracking()
            .Where(u => u.Id == userId)
            .Select(u => new UserResponse(
                u.Id,
                u.FirstName,
                u.LastName,
                u.Email,
                u.Role
            ))
            .FirstOrDefaultAsync(token);

        return user ?? throw new UnauthorizedException(ErrorCodes.Auth.Unauthorized);
    }

    private async Task<AuthTokens> CreateSessionAsync(User user, bool rememberMe, Guid familyId, CancellationToken token)
    {
        var (access, accessExpires) = tokenService.CreateAccessToken(user);
        var refresh = tokenService.CreateRefreshToken();

        var createdAt = timeProvider.GetUtcNow().UtcDateTime;
        var expiresAt = timeProvider.GetUtcNow().UtcDateTime.AddDays(rememberMe ? 30 : 1);

        db.RefreshSessions.Add(new RefreshSession
        {
            TokenHash = tokenService.HashToken(refresh),
            FamilyId = familyId,
            RememberMe = rememberMe,
            CreatedAt = createdAt,
            ExpiresAt = expiresAt,
            UserId = user.Id
        });
        await db.SaveChangesAsync(token);

        return new AuthTokens(access, accessExpires, refresh, expiresAt, rememberMe);
    }

    private static UserResponse ToUserResponse(User user)
    {
        return new UserResponse(
            user.Id,
            user.FirstName,
            user.LastName,
            user.Email,
            user.Role
        );
    }
}
