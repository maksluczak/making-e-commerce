namespace Making.Api.Modules.Cart.Dtos;

public sealed record CartResponse(IReadOnlyList<CartItemResponse> Items, decimal Total);
