using System.ComponentModel.DataAnnotations;

namespace Making.Api.Common.Options;

public sealed class AppUrlsOptions
{
    public const string Section = "App";

    [Required]
    [Url]
    public string FrontendUrl { get; init; } = "";
}
