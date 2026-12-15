namespace Making.Api.Modules.Admin.Dtos;

public sealed record AdminProductResponse(
    Guid Id,
    string Name,
    string Slug,
    decimal Price,
    bool IsActive,
    IReadOnlyList<AdminColorResponse> Colors
);
