namespace Making.Api.Modules.Orders.Entities;

public class Order
{
    public Guid Id { get; set; }
    public int Number { get; set; }
    public OrderStatus Status { get; set; }
    public PaymentMethod PaymentMethod { get; set; }
    public bool IsPaid { get; set; }
    public decimal Total { get; set; }
    public DateTime CreatedAt { get; set; }

    public string FullName { get; set; } = string.Empty;
    public string Street { get; set; } = string.Empty;
    public string PostalCode { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;

    public Guid UserId { get; set; }

    public List<OrderItem> Items { get; set; } = [];
}
