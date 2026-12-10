using Making.Api.Modules.Catalog.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Making.Api.Infrastructure.Database.Configurations.Catalog;

public sealed class ProductImageConfiguration : IEntityTypeConfiguration<ProductImage>
{
    public void Configure(EntityTypeBuilder<ProductImage> builder)
    {
        builder.Property(i => i.StorageKey).HasMaxLength(300);
        builder.Property(i => i.AltText).HasMaxLength(200);

        builder.HasOne(i => i.ProductColor)
            .WithMany(c => c.Images)
            .HasForeignKey(i => i.ProductColorId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
