using Making.Api.Modules.Cart.Services;

namespace Making.Api.Modules.Cart;

public static class CartModule
{
    public static IServiceCollection AddCartModule(this IServiceCollection services)
    {
        services.AddScoped<CartService>();
        return services;
    }
}
