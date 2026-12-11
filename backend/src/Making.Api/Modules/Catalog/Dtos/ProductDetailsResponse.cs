using Making.Api.Modules.Catalog.Entities;

namespace Making.Api.Modules.Catalog.Dtos;

public sealed record ProductDetailsResponse(
    Guid Id,
    string Name,
    string Slug,
    string Description,
    decimal Price,
    Gender Gender,
    CategoryResponse Category,
    IReadOnlyList<ProductColorResponse> Colors
);
