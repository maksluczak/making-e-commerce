using Making.Api.Modules.Orders.Services;

namespace Making.Api.Modules.Orders;

public static class OrdersModule
{
    public static IServiceCollection AddOrdersModule(this IServiceCollection services)
    {
        services.AddScoped<CheckoutService>();
        services.AddScoped<OrdersService>();
        return services;
    }
}
