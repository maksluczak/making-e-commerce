using Making.Api.Common.Options;

namespace Making.Api.Common.Extensions;

public static class OptionsExtensions
{
    public static IServiceCollection AddAppOptions(this IServiceCollection services)
    {
        services.AddValidatedOptions<JwtOptions>(JwtOptions.Section);
        services.AddValidatedOptions<CorsOriginsOptions>(CorsOriginsOptions.Section);
        services.AddValidatedOptions<AuthCookieOptions>(AuthCookieOptions.Section);
        services.AddValidatedOptions<AppUrlsOptions>(AppUrlsOptions.Section);
        services.AddValidatedOptions<StorageOptions>(StorageOptions.Section);

        return services;
    }

    private static void AddValidatedOptions<TOptions>(this IServiceCollection services, string section)
        where TOptions : class
    {
        services.AddOptions<TOptions>()
            .BindConfiguration(section)
            .ValidateDataAnnotations()
            .ValidateOnStart();
    }
}
