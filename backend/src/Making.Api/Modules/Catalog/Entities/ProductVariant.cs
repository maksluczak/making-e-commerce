using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Catalog.Entities;

public class ProductVariant
{
    [Key]
    public Guid Id { get; set; }
    public string Size { get; set; } = string.Empty;
    public int Stock { get; set; }

    public Guid ProductColorId { get; set; }
    public ProductColor ProductColor { get; set; } = null!;
}
