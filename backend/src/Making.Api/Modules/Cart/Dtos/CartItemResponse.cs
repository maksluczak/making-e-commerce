namespace Making.Api.Modules.Cart.Dtos;

public sealed record CartItemResponse(
    Guid Id,
    Guid VariantId,
    string ProductName,
    string ProductSlug,
    string ColorName,
    string Size,
    string? ImageUrl,
    decimal UnitPrice,
    int Quantity,
    decimal LineTotal,
    bool InStock
);
