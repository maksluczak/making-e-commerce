using Making.Api.Modules.Auth.Entities;
using Making.Api.Modules.Orders.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Making.Api.Infrastructure.Database.Configurations.Orders;

public sealed class OrderConfiguration : IEntityTypeConfiguration<Order>
{
    public void Configure(EntityTypeBuilder<Order> builder)
    {
        builder.Property(o => o.Number).UseIdentityAlwaysColumn();
        builder.HasIndex(o => o.Number).IsUnique();

        builder.Property(o => o.Status).HasConversion<string>().HasMaxLength(20);
        builder.Property(o => o.PaymentMethod).HasConversion<string>().HasMaxLength(20);
        builder.Property(o => o.Total).HasPrecision(10, 2);
        builder.Property(o => o.FullName).HasMaxLength(100);
        builder.Property(o => o.Street).HasMaxLength(200);
        builder.Property(o => o.PostalCode).HasMaxLength(6);
        builder.Property(o => o.City).HasMaxLength(100);
        builder.Property(o => o.Phone).HasMaxLength(20);

        builder.HasOne<User>()
            .WithMany()
            .HasForeignKey(o => o.UserId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
