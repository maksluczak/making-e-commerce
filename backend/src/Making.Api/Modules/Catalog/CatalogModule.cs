using Making.Api.Modules.Catalog.Services;

namespace Making.Api.Modules.Catalog;

public static class CatalogModule
{
    public static IServiceCollection AddCatalogModule(this IServiceCollection services)
    {
        services.AddScoped<CatalogService>();
        return services;
    }
}
