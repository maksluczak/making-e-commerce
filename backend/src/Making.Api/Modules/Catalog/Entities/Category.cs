using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Catalog.Entities;

public class Category
{
    [Key]
    public Guid Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;

    public List<Product> Products { get; set; } = [];
}
