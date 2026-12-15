using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Cart.Dtos;

public sealed record AddCartItemRequest(Guid VariantId, [Range(1, 10)] int Quantity);
