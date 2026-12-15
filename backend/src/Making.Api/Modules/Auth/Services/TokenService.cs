using System.Security.Cryptography;
using System.Text;
using Making.Api.Common.Options;
using Making.Api.Modules.Auth.Entities;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

namespace Making.Api.Modules.Auth.Services;

public sealed class TokenService(IOptions<JwtOptions> jwtOptions, TimeProvider timeProvider)
{
    public (string Token, DateTimeOffset ExpiresAt) CreateAccessToken(User user)
    {
        var jwt = jwtOptions.Value;
        var expiresAt = timeProvider.GetUtcNow().AddMinutes(jwt.AccessTokenMinutes);

        var descriptor = new SecurityTokenDescriptor
        {
            Issuer = jwt.Issuer,
            Audience = jwt.Audience,
            Expires = expiresAt.UtcDateTime,
            SigningCredentials = new SigningCredentials(
                new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwt.Secret)),
                SecurityAlgorithms.HmacSha256
            ),
            Claims = new Dictionary<string, object>
            {
                [JwtRegisteredClaimNames.Sub] = user.Id.ToString(),
                ["role"] = user.Role.ToString()
            }
        };

        return (new JsonWebTokenHandler().CreateToken(descriptor), expiresAt);
    }

    public string CreateRefreshToken()
    {
        return Base64UrlEncoder.Encode(RandomNumberGenerator.GetBytes(32));
    }

    public string HashToken(string token)
    {
        return Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(token)));
    }
}
