using System.ComponentModel.DataAnnotations;

namespace Making.Api.Common.Options;

public sealed class JwtOptions
{
    public const string Section = "Jwt";

    [Required]
    [MinLength(32)]
    public string Secret { get; init; } = "";

    [Required]
    public string Issuer { get; init; } = "";

    [Required]
    public string Audience { get; init; } = "";

    [Range(5, 60)]
    public int AccessTokenMinutes { get; init; } = 15;
}
