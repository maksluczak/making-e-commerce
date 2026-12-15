using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Admin.Dtos;

public sealed record SizeStockDto([Required, MaxLength(10)] string Size, [Range(0, 100_000)] int Stock);
