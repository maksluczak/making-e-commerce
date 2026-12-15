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
                        StatusCodes.Status401Unauthorized => ErrorCodes.Auth.Unauthorized,
                        StatusCodes.Status403Forbidden => ErrorCodes.Auth.Forbidden,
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
                var parameterNames = context.ActionDescriptor.Parameters.Select(parameter => parameter.Name).ToHashSet();

                var invalidEntries = context.ModelState.Where(entry => entry.Value is { Errors.Count: > 0 }).ToList();
                if (invalidEntries.Count > 1)
                {
                    invalidEntries.RemoveAll(entry => parameterNames.Contains(entry.Key));
                }

                var errors = invalidEntries
                    .GroupBy(entry => ToFieldName(entry.Key))
                    .ToDictionary(
                        group => group.Key,
                        group => group
                            .SelectMany(entry => entry.Value!.Errors)
                            .Select(error => error.ErrorMessage.StartsWith("validation.") ? error.ErrorMessage : ErrorCodes.Common.InvalidValue)
                            .Distinct()
                            .ToArray());

                var problemDetailsFactory = context.HttpContext.RequestServices
                    .GetRequiredService<ProblemDetailsFactory>();

                var problem = problemDetailsFactory.CreateProblemDetails(
                    context.HttpContext,
                    statusCode: StatusCodes.Status400BadRequest,
                    detail: "One or more validation errors occurred.");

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
        if (fieldName.Length == 0)
        {
            return "body";
        }

        return string.Join('.', fieldName.Split('.').Select(part => JsonNamingPolicy.CamelCase.ConvertName(part)));
    }
}
