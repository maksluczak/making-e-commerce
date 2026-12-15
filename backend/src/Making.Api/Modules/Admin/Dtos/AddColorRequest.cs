using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Admin.Dtos;

public sealed record AddColorRequest(
    [Required, MaxLength(50)] string Name,
    [Required, MaxLength(50), RegularExpression("^[a-z0-9]+(-[a-z0-9]+)*$")] string Slug,
    [Required, RegularExpression("^#[0-9a-fA-F]{6}$")] string HexCode,
    [MinLength(1)] IReadOnlyList<SizeStockDto> Sizes
);
