using Making.Api.Common.Errors;
using Making.Api.Common.Security;
using Making.Api.Modules.Auth.Dtos;
using Making.Api.Modules.Auth.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;

namespace Making.Api.Modules.Auth.Controllers;

[ApiController]
[Route("api/v1/auth")]
public sealed class AuthController(AuthService authService, AuthCookies authCookies) : ControllerBase
{
    [HttpPost("register")]
    [EnableRateLimiting(SecurityExtensions.AuthRateLimitPolicy)]
    public async Task<ActionResult<UserResponse>> Register(RegisterRequest request, CancellationToken token)
    {
        var user = await authService.RegisterAsync(request, token);
        return StatusCode(StatusCodes.Status201Created, user);
    }

    [HttpPost("login")]
    [EnableRateLimiting(SecurityExtensions.AuthRateLimitPolicy)]
    public async Task<UserResponse> Login(LoginRequest request, CancellationToken token)
    {
        var result = await authService.LoginAsync(request, token);
        authCookies.Write(Response, result.Tokens);
        return result.User;
    }

    [HttpPost("refresh")]
    public async Task<NoContentResult> Refresh(CancellationToken token)
    {
        var refreshToken = authCookies.ReadRefreshToken(Request)
            ?? throw new UnauthorizedException(ErrorCodes.Auth.SessionExpired);

        var tokens = await authService.RefreshAsync(refreshToken, token);
        authCookies.Write(Response, tokens);
        return NoContent();
    }

    [HttpPost("logout")]
    public async Task<NoContentResult> Logout(CancellationToken token)
    {
        await authService.LogoutAsync(authCookies.ReadRefreshToken(Request), token);
        authCookies.Clear(Response);
        return NoContent();
    }

    [Authorize]
    [HttpGet("me")]
    public Task<UserResponse> Me(CancellationToken token)
    {
        return authService.GetCurrentUserAsync(User.GetUserId(), token);
    }
}
