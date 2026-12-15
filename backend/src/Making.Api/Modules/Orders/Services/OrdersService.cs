using Making.Api.Common.Errors;
using Making.Api.Infrastructure.Database;
using Making.Api.Modules.Orders.Dtos;
using Making.Api.Modules.Orders.Entities;
using Microsoft.EntityFrameworkCore;

namespace Making.Api.Modules.Orders.Services;

public sealed class OrdersService(AppDbContext db)
{
    public async Task<IReadOnlyList<OrderSummaryResponse>> GetMyOrdersAsync(Guid userId, CancellationToken token)
    {
        return await db.Orders
            .AsNoTracking()
            .Where(o => o.UserId == userId)
            .OrderByDescending(o => o.CreatedAt)
            .Select(o => new OrderSummaryResponse(
                o.Id,
                o.Number,
                o.Status,
                o.Total,
                o.CreatedAt
            ))
            .ToListAsync(token);
    }

    public async Task<OrderResponse> GetMyOrderAsync(Guid userId, Guid orderId, CancellationToken token)
    {
        var order = await db.Orders
            .AsNoTracking()
            .Where(o => o.Id == orderId && o.UserId == userId)
            .Include(o => o.Items)
            .FirstOrDefaultAsync(token) ?? throw new NotFoundException(ErrorCodes.Orders.NotFound);

        return OrderMapper.ToResponse(order);
    }

    public async Task<OrderResponse> CancelAsync(Guid userId, Guid orderId, CancellationToken token)
    {
        var order = await db.Orders
            .Where(o => o.Id == orderId && o.UserId == userId)
            .Include(o => o.Items)
            .FirstOrDefaultAsync(token) ?? throw new NotFoundException(ErrorCodes.Orders.NotFound);

        if (order.Status != OrderStatus.Placed)
        {
            throw new BusinessRuleException(ErrorCodes.Orders.CannotCancel);
        }

        await using var transaction = await db.Database.BeginTransactionAsync(token);

        var cancelled = await db.Orders
            .Where(o => o.Id == order.Id && o.Status == OrderStatus.Placed)
            .ExecuteUpdateAsync(s => s.SetProperty(o => o.Status, OrderStatus.Cancelled), token);

        if (cancelled == 0)
        {
            throw new BusinessRuleException(ErrorCodes.Orders.CannotCancel);
        }

        foreach (var item in order.Items.Where(i => i.ProductVariantId is not null))
        {
            await db.ProductVariants
                .Where(v => v.Id == item.ProductVariantId)
                .ExecuteUpdateAsync(s => s.SetProperty(v => v.Stock, v => v.Stock + item.Quantity), token);
        }

        await transaction.CommitAsync(token);

        order.Status = OrderStatus.Cancelled;
        return OrderMapper.ToResponse(order);
    }
}
