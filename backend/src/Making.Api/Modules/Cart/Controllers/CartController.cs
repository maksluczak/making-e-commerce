using Making.Api.Common.Security;
using Making.Api.Modules.Cart.Dtos;
using Making.Api.Modules.Cart.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Making.Api.Modules.Cart.Controllers;

[ApiController]
[Authorize]
[Route("api/v1/cart")]
public sealed class CartController(CartService cartService) : ControllerBase
{
    [HttpGet]
    public Task<CartResponse> GetCart(CancellationToken ct)
    {
        return cartService.GetCartAsync(User.GetUserId(), ct);
    }

    [HttpPost("items")]
    public Task<CartResponse> AddItem(AddCartItemRequest request, CancellationToken ct)
    {
        return cartService.AddItemAsync(User.GetUserId(), request, ct);
    }

    [HttpPatch("items/{itemId:guid}")]
    public Task<CartResponse> UpdateItem(Guid itemId, UpdateCartItemRequest request, CancellationToken ct)
    {
        return cartService.UpdateItemAsync(User.GetUserId(), itemId, request, ct);
    }

    [HttpDelete("items/{itemId:guid}")]
    public Task<CartResponse> RemoveItem(Guid itemId, CancellationToken ct)
    {
        return cartService.RemoveItemAsync(User.GetUserId(), itemId, ct);
    }
}
