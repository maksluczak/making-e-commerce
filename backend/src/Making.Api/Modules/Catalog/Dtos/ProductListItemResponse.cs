using Making.Api.Modules.Catalog.Entities;

namespace Making.Api.Modules.Catalog.Dtos;

public sealed record ProductListItemResponse(
    Guid Id,
    string Name,
    string Slug,
    decimal Price,
    Gender Gender,
    string? ImageUrl,
    IReadOnlyList<ColorSwatchResponse> Colors
);
