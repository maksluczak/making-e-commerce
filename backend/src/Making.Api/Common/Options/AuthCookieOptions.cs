namespace Making.Api.Common.Options;

public sealed class AuthCookieOptions
{
    public const string Section = "Cookies";

    public string? Domain { get; init; }
}
