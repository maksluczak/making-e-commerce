using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Cart.Dtos;

public sealed record UpdateCartItemRequest([Range(1, 10)] int Quantity);
