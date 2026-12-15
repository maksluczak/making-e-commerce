using Making.Api.Modules.Catalog.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Making.Api.Infrastructure.Database.Configurations.Catalog;

public sealed class ProductVariantConfiguration : IEntityTypeConfiguration<ProductVariant>
{
    public void Configure(EntityTypeBuilder<ProductVariant> builder)
    {
        builder.Property(v => v.Size).HasMaxLength(10);

        builder.HasIndex(v => new { v.ProductColorId, v.Size }).IsUnique();
        builder.ToTable(t => t.HasCheckConstraint("ck_product_variants_stock_non_negative", "stock >= 0"));

        builder.HasOne(v => v.ProductColor)
            .WithMany(c => c.Variants)
            .HasForeignKey(v => v.ProductColorId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
