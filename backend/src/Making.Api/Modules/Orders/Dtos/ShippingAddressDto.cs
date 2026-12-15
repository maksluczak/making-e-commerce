using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Orders.Dtos;

public sealed record ShippingAddressDto(
    [Required, MaxLength(100)] string FullName,
    [Required, MaxLength(200)] string Street,
    [Required, RegularExpression(@"^\d{2}-\d{3}$")] string PostalCode,
    [Required, MaxLength(100)] string City,
    [Required, RegularExpression(@"^\+?[0-9 ]{9,15}$")] string Phone
);
