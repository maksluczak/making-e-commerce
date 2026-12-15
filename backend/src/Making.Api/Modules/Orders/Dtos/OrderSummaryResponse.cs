using Making.Api.Modules.Orders.Entities;

namespace Making.Api.Modules.Orders.Dtos;

public sealed record OrderSummaryResponse(Guid Id, int Number, OrderStatus Status, decimal Total, DateTime CreatedAt);
