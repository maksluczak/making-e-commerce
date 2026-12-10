using Making.Api.Modules.Catalog.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Making.Api.Infrastructure.Database.Configurations.Catalog;

public sealed class ProductColorConfiguration : IEntityTypeConfiguration<ProductColor>
{
    public void Configure(EntityTypeBuilder<ProductColor> builder)
    {
        builder.Property(c => c.Name).HasMaxLength(50);
        builder.Property(c => c.Slug).HasMaxLength(50);
        builder.Property(c => c.HexCode).HasMaxLength(7);

        builder.HasIndex(c => new { c.ProductId, c.Slug }).IsUnique();

        builder.HasOne(c => c.Product)
            .WithMany(p => p.Colors)
            .HasForeignKey(c => c.ProductId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
