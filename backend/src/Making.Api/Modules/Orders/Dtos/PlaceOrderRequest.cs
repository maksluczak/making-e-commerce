using Making.Api.Modules.Orders.Entities;

namespace Making.Api.Modules.Orders.Dtos;

public sealed record PlaceOrderRequest(ShippingAddressDto ShippingAddress, PaymentMethod PaymentMethod);
