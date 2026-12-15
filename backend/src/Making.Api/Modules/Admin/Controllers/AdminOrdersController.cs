using Making.Api.Common.Pagination;
using Making.Api.Common.Security;
using Making.Api.Modules.Admin.Dtos;
using Making.Api.Modules.Admin.Services;
using Making.Api.Modules.Orders.Dtos;
using Making.Api.Modules.Orders.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Making.Api.Modules.Admin.Controllers;

[ApiController]
[Authorize(Policy = SecurityExtensions.AdminPolicy)]
[Route("api/v1/admin/orders")]
public sealed class AdminOrdersController(AdminOrderService orderService) : ControllerBase
{
    [HttpGet]
    public Task<PagedResponse<OrderSummaryResponse>> GetAll([FromQuery] OrderStatus? status, CancellationToken token, [FromQuery] int page = 1)
    {
        return orderService.GetAllAsync(status, page, token);
    }

    [HttpPatch("{orderId:guid}/status")]
    public Task<OrderResponse> ChangeStatus(Guid orderId, ChangeOrderStatusRequest request, CancellationToken token)
    {
        return orderService.ChangeStatusAsync(orderId, request.Status, token);
    }
}
