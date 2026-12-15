using Making.Api.Infrastructure.Database;
using Microsoft.EntityFrameworkCore;

namespace Making.Api.Common.Extensions;

public static class DatabaseExtensions
{
    public const string ConnectionStringName = "Default";

    public static IServiceCollection AddDatabase(this IServiceCollection services)
    {
        services.AddDbContext<AppDbContext>((serviceProvider, options) =>
        {
            var configuration = serviceProvider.GetRequiredService<IConfiguration>();
            var connectionString = configuration.GetConnectionString(ConnectionStringName)
                ?? throw new InvalidOperationException(
                    $"Missing connection string 'ConnectionStrings:{ConnectionStringName}'.");

            options
                .UseNpgsql(connectionString)
                .UseSnakeCaseNamingConvention();
        });

        services.AddHealthChecks()
            .AddDbContextCheck<AppDbContext>("database");

        return services;
    }
}
