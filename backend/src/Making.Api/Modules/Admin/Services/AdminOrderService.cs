using Making.Api.Common.Pagination;
using Making.Api.Modules.Orders.Dtos;
using Making.Api.Modules.Orders.Entities;

namespace Making.Api.Modules.Admin.Services;

public sealed class AdminOrderService
{
    public Task<PagedResponse<OrderSummaryResponse>> GetAllAsync(OrderStatus? status, int page, CancellationToken ct) => throw new NotImplementedException();
    public Task<OrderResponse> ChangeStatusAsync(Guid orderId, OrderStatus status, CancellationToken ct) => throw new NotImplementedException();
}
