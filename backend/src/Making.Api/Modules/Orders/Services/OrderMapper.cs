using Making.Api.Modules.Orders.Dtos;
using Making.Api.Modules.Orders.Entities;

namespace Making.Api.Modules.Orders.Services;

public static class OrderMapper
{
    public static OrderResponse ToResponse(Order order)
    {
        return new OrderResponse(
            order.Id,
            order.Number,
            order.Status,
            order.PaymentMethod,
            order.IsPaid,
            order.Total,
            order.CreatedAt,
            new ShippingAddressDto(order.FullName, order.Street, order.PostalCode, order.City, order.Phone),
            order.Items
                .Select(i => new OrderItemResponse(
                    i.ProductName,
                    i.ColorName,
                    i.Size,
                    i.UnitPrice,
                    i.Quantity,
                    i.UnitPrice * i.Quantity
                ))
                .ToList()
        );
    }
}
