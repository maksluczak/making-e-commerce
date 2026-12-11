namespace Making.Api.Modules.Catalog.Dtos;

public sealed record ProductColorResponse(
    Guid Id,
    string Name,
    string Slug,
    string HexCode,
    IReadOnlyList<string> ImageUrls,
    IReadOnlyList<VariantResponse> Variants
);
