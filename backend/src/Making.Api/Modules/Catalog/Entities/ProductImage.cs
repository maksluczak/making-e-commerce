using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Catalog.Entities;

public class ProductImage
{
    [Key]
    public Guid Id { get; set; }
    public string StorageKey { get; set; } = string.Empty;
    public string AltText { get; set; } = string.Empty;
    public int SortOrder { get; set; }

    public Guid ProductColorId { get; set; }
    public ProductColor ProductColor { get; set; } = null!;
}
