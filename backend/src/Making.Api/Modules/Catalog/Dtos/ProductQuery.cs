using System.ComponentModel.DataAnnotations;
using Making.Api.Modules.Catalog.Entities;

namespace Making.Api.Modules.Catalog.Dtos;

public sealed class ProductQuery : IValidatableObject
{
    public string? Category { get; init; }
    public Gender? Gender { get; init; }
    public string? Color { get; init; }
    public string? Size { get; init; }

    [Range(0.0, 100_000.0)]
    public decimal? MinPrice { get; init; }

    [Range(0.0, 100_000.0)]
    public decimal? MaxPrice { get; init; }

    [MaxLength(100)]
    public string? Search { get; init; }
    public ProductSort Sort { get; init; } = ProductSort.Newest;

    [Range(1, 10_000)]
    public int Page { get; init; } = 1;

    [Range(1, 48)]
    public int PageSize { get; init; } = 24;

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (MinPrice > MaxPrice)
        {
            yield return new ValidationResult("validation.min_greater_than_max", [nameof(MaxPrice)]);
        }
    }
}
