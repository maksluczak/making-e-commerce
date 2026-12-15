using Making.Api.Common.Options;
using Microsoft.Extensions.Options;

namespace Making.Api.Modules.Auth.Services;

public sealed class AuthCookies(IOptions<AuthCookieOptions> options)
{
    public const string AccessTokenCookie = "access_token";
    public const string RefreshTokenCookie = "refresh_token";

    private const string RefreshTokenPath = "/api/v1/auth";

    public void Write(HttpResponse response, AuthTokens tokens)
    {
        response.Cookies.Append(
            AccessTokenCookie,
            tokens.AccessToken,
            CreateOptions("/", tokens.AccessTokenExpiresAt)
        );
    }

    public void Clear(HttpResponse response)
    {
        response.Cookies.Delete(AccessTokenCookie, CreateOptions("/", null));
        response.Cookies.Delete(AccessTokenCookie, CreateOptions(RefreshTokenPath, null));
    }

    public string? ReadRefreshToken(HttpRequest request)
    {
        return request.Cookies[RefreshTokenCookie];
    }

    private CookieOptions CreateOptions(string path, DateTimeOffset? expires)
    {
        return new CookieOptions
        {
            HttpOnly = true,
            Secure = true,
            SameSite = SameSiteMode.Strict,
            Path = path,
            Domain = options.Value.Domain,
            Expires = expires
        };
    }
}
