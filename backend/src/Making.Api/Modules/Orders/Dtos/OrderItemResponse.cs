namespace Making.Api.Modules.Orders.Dtos;

public sealed record OrderItemResponse(
    string ProductName,
    string ColorName,
    string Size,
    decimal UnitPrice,
    int Quantity,
    decimal LineTotal
);
