using Making.Api.Common.Errors;
using Making.Api.Infrastructure.Database;
using Making.Api.Modules.Orders.Dtos;
using Making.Api.Modules.Orders.Entities;
using Microsoft.EntityFrameworkCore;

namespace Making.Api.Modules.Orders.Services;

public sealed class CheckoutService(AppDbContext db, TimeProvider timeProvider)
{
    public async Task<OrderResponse> PlaceOrderAsync(Guid userId, PlaceOrderRequest request, CancellationToken token)
    {
        var cart = await db.Carts
            .Include(c => c.Items)
                .ThenInclude(i => i.ProductVariant)
                    .ThenInclude(v => v.ProductColor)
                        .ThenInclude(c => c.Product)
            .FirstOrDefaultAsync(c => c.UserId == userId, token);

        if (cart is null || cart.Items.Count == 0)
            throw new BusinessRuleException(ErrorCodes.Orders.CartEmpty);

        await using var transaction = await db.Database.BeginTransactionAsync(token);

        foreach (var item in cart.Items)
        {
            var updatedRows = await db.ProductVariants
                .Where(v => v.Id == item.ProductVariantId && v.Stock >= item.Quantity)
                .ExecuteUpdateAsync(s => s.SetProperty(v => v.Stock, v => v.Stock - item.Quantity), token);

            if (updatedRows == 0)
                throw new ConflictException(ErrorCodes.Orders.OutOfStock);
        }

        var address = request.ShippingAddress;
        var order = new Order
        {
            UserId = userId,
            Status = OrderStatus.Placed,
            PaymentMethod = request.PaymentMethod,
            IsPaid = false,
            CreatedAt = timeProvider.GetUtcNow().UtcDateTime,
            FullName = address.FullName,
            Street = address.Street,
            PostalCode = address.PostalCode,
            City = address.City,
            Phone = address.Phone,
            Items = cart.Items.Select(i => new OrderItem
            {
                ProductVariantId = i.ProductVariantId,
                ProductName = i.ProductVariant.ProductColor.Product.Name,
                ColorName = i.ProductVariant.ProductColor.Name,
                Size = i.ProductVariant.Size,
                UnitPrice = i.ProductVariant.ProductColor.Product.Price,
                Quantity = i.Quantity,
            }
            ).ToList()
        };
        order.Total = order.Items.Sum(i => i.UnitPrice * i.Quantity);

        db.Orders.Add(order);
        db.CartItems.RemoveRange(cart.Items);

        await db.SaveChangesAsync(token);
        await transaction.CommitAsync(token);

        return OrderMapper.ToResponse(order);
    }
}
