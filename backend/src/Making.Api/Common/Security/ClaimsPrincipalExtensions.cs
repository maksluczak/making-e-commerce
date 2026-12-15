using System.Security.Claims;
using Making.Api.Common.Errors;
using Microsoft.IdentityModel.JsonWebTokens;

namespace Making.Api.Common.Security;

public static class ClaimsPrincipalExtensions
{
    public static Guid GetUserId(this ClaimsPrincipal user)
    {
        var value = user.FindFirstValue(JwtRegisteredClaimNames.Sub)
            ?? throw new UnauthorizedException(ErrorCodes.Auth.Unauthorized);

        return Guid.Parse(value);
    }
}
