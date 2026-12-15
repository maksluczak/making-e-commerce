using Making.Api.Modules.Orders.Entities;

namespace Making.Api.Modules.Orders.Dtos;

public sealed record OrderResponse(
    Guid Id,
    int Number,
    OrderStatus Status,
    PaymentMethod PaymentMethod,
    bool IsPaid,
    decimal Total,
    DateTime CreatedAt,
    ShippingAddressDto ShippingAddress,
    IReadOnlyList<OrderItemResponse> Items
);
