using System.ComponentModel.DataAnnotations;
using Making.Api.Common.Validation;
using Making.Api.Modules.Catalog.Entities;

namespace Making.Api.Modules.Admin.Dtos;

public sealed record SaveProductRequest(
    [Required, MaxLength(100)] string Name,
    [Required, MaxLength(100), RegularExpression("^[a-z0-9]+(-[a-z0-9]+)*$")] string Slug,
    [Required, MaxLength(4000)] string Description,
    Gender Gender,
    [Range(0.01, 99_999_999.99), DecimalPlaces(2)] decimal Price,
    [Required] string CategorySlug
);
