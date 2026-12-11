using Making.Api.Modules.Catalog.Entities;

namespace Making.Api.Modules.Catalog.Dtos;

public sealed class ProductQuery
{
    public string? Category { get; init; }
    public Gender? Gender { get; init; }
    public string? Color { get; init; }
    public string? Size { get; init; }
    public decimal? MinPrice { get; init; }
    public decimal? MaxPrice { get; init; }
    public string? Search { get; init; }
    public ProductSort Sort { get; init; } = ProductSort.Newest;
    public int Page { get; init; } = 1;
    public int PageSize { get; init; } = 24;
}
