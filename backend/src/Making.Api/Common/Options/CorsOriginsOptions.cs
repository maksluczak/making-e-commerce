using System.ComponentModel.DataAnnotations;

namespace Making.Api.Common.Options;

public sealed class CorsOriginsOptions
{
    public const string Section = "Cors";

    [Required]
    [MinLength(1)]
    public string[] AllowedOrigins { get; init; } = [];
}
