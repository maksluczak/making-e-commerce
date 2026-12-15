using Making.Api.Modules.Orders.Entities;

namespace Making.Api.Modules.Admin.Dtos;

public sealed record ChangeOrderStatusRequest(OrderStatus Status);
