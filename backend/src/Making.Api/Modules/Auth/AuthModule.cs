using Making.Api.Modules.Auth.Entities;
using Making.Api.Modules.Auth.Services;
using Microsoft.AspNetCore.Identity;

namespace Making.Api.Modules.Auth;

public static class AuthModule
{
    public static IServiceCollection AddAuthModule(this IServiceCollection services)
    {
        services.AddSingleton(TimeProvider.System);
        services.AddSingleton<IPasswordHasher<User>, PasswordHasher<User>>();
        services.AddSingleton<TokenService>();
        services.AddSingleton<AuthCookies>();
        services.AddScoped<AuthService>();
        return services;
    }
}
