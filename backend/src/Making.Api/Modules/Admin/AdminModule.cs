using Making.Api.Modules.Admin.Services;

namespace Making.Api.Modules.Admin;

public static class AdminModule
{
    public static IServiceCollection AddAdminModule(this IServiceCollection services)
    {
        services.AddScoped<AdminProductService>();
        services.AddScoped<AdminOrderService>();
        services.AddScoped<AdminUserService>();
        return services;
    }
}
