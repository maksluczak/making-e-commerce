using System.ComponentModel.DataAnnotations;

namespace Making.Api.Common.Options;

public sealed class StorageOptions
{
    public const string Section = "Storage";

    [Required]
    [Url]
    public string PublicBaseUrl { get; init; } = "";
}
