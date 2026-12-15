using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Admin.Dtos;

public sealed record SetStockRequest([Range(0, 100_000)] int Stock);
