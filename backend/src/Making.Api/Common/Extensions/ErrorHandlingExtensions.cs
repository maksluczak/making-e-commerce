using System.Text.Json;
using Making.Api.Common.Errors;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Infrastructure;

namespace Making.Api.Common.Extensions;

public static class ErrorHandlingExtensions
{
    public static IServiceCollection AddAppErrorHandling(this IServiceCollection services)
    {
        services.AddProblemDetails(options =>
        {
            options.CustomizeProblemDetails = context =>
            {
                var problem = context.ProblemDetails;

                if (!problem.Extensions.ContainsKey("code"))
                {
                    problem.Extensions["code"] = problem.Status switch
                    {
                        StatusCodes.Status400BadRequest => ErrorCodes.Common.BadRequest,
                        StatusCodes.Status404NotFound => ErrorCodes.Common.NotFound,
                        StatusCodes.Status405MethodNotAllowed => ErrorCodes.Common.MethodNotAllowed,
                        StatusCodes.Status429TooManyRequests => ErrorCodes.Common.TooManyRequests,
                        _ => ErrorCodes.Common.Unexpected,
                    };
                }

                problem.Extensions["traceId"] = context.HttpContext.TraceIdentifier;
            };
        });

        services.PostConfigure<ApiBehaviorOptions>(options =>
        {
            options.InvalidModelStateResponseFactory = context =>
            {
                var errors = context.ModelState
                    .Where(entry => entry.Value is { Errors.Count: > 0 })
                    .GroupBy(entry => ToFieldName(entry.Key))
                    .ToDictionary(group => group.Key, _ => new[] { ErrorCodes.Common.InvalidValue });

                var problemDetailsFactory = context.HttpContext.RequestServices
                    .GetRequiredService<ProblemDetailsFactory>();
                var problem = problemDetailsFactory.CreateProblemDetails(
                    context.HttpContext,
                    statusCode: StatusCodes.Status400BadRequest,
                    detail: "The request body is invalid.");
                problem.Extensions["code"] = ErrorCodes.Common.ValidationFailed;
                problem.Extensions["errors"] = errors;

                return new BadRequestObjectResult(problem)
                {
                    ContentTypes = { "application/problem+json" },
                };
            };
        });

        services.AddExceptionHandler<GlobalExceptionHandler>();

        return services;
    }

    private static string ToFieldName(string modelStateKey)
    {
        var fieldName = modelStateKey.TrimStart('$', '.');
        return fieldName.Length > 0 ? JsonNamingPolicy.CamelCase.ConvertName(fieldName) : "body";
    }
}
