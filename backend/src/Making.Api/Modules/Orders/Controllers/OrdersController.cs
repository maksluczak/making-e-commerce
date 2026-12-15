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
    public async Task<ActionResult<OrderResponse>> PlaceOrder(PlaceOrderRequest request, CancellationToken token)
    {
        var order = await checkoutService.PlaceOrderAsync(User.GetUserId(), request, token);
        return CreatedAtAction(nameof(GetOrder), new { orderId = order.Id }, order);
    }

    [HttpGet]
    public Task<IReadOnlyList<OrderSummaryResponse>> GetOrders(CancellationToken token)
    {
        return ordersService.GetMyOrdersAsync(User.GetUserId(), token);
    }

    [HttpGet("{orderId:guid}")]
    public Task<OrderResponse> GetOrder(Guid orderId, CancellationToken token)
    {
        return ordersService.GetMyOrderAsync(User.GetUserId(), orderId, token);
    }

    [HttpPost("{orderId:guid}/cancel")]
    public Task<OrderResponse> Cancel(Guid orderId, CancellationToken token)
    {
        return ordersService.CancelAsync(User.GetUserId(), orderId, token);
    }
}
