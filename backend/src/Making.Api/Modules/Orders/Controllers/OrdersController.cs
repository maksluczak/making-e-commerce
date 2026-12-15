using Making.Api.Common.Security;
using Making.Api.Modules.Orders.Dtos;
using Making.Api.Modules.Orders.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Making.Api.Modules.Orders.Controllers;

[ApiController]
[Authorize]
[Route("api/v1/orders")]
public sealed class OrdersController(
    CheckoutService checkoutService,
    OrdersService ordersService) : ControllerBase
{
    [HttpPost]
    public async Task<ActionResult<OrderResponse>> PlaceOrder(PlaceOrderRequest request, CancellationToken ct)
    {
        var order = await checkoutService.PlaceOrderAsync(User.GetUserId(), request, ct);
        return CreatedAtAction(nameof(GetOrder), new { orderId = order.Id }, order);
    }

    [HttpGet]
    public Task<IReadOnlyList<OrderSummaryResponse>> GetOrders(CancellationToken ct)
    {
        return ordersService.GetMyOrdersAsync(User.GetUserId(), ct);
    }

    [HttpGet("{orderId:guid}")]
    public Task<OrderResponse> GetOrder(Guid orderId, CancellationToken ct)
    {
        return ordersService.GetMyOrderAsync(User.GetUserId(), orderId, ct);
    }

    [HttpPost("{orderId:guid}/cancel")]
    public Task<OrderResponse> Cancel(Guid orderId, CancellationToken ct)
    {
        return ordersService.CancelAsync(User.GetUserId(), orderId, ct);
    }
}
