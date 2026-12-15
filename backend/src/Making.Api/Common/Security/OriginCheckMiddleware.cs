using Making.Api.Common.Errors;
using Making.Api.Common.Options;
using Microsoft.Extensions.Options;

namespace Making.Api.Common.Security;

public sealed class OriginCheckMiddleware(RequestDelegate next, IOptions<CorsOriginsOptions> options)
{
    public async Task InvokeAsync(HttpContext context)
    {
        var method = context.Request.Method;
        var changesState = !HttpMethods.IsGet(method) && !HttpMethods.IsHead(method) && !HttpMethods.IsOptions(method);
        var origin = context.Request.Headers.Origin.ToString();

        if (changesState && origin.Length > 0 && !options.Value.AllowedOrigins.Contains(origin))
        {
            throw new ForbiddenException(ErrorCodes.Auth.InvalidOrigin);
        }

        await next(context);
    }
}
