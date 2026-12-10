using System.Text.Json;
using FluentValidation;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

namespace Making.Api.Common.Errors;

public sealed class GlobalExceptionHandler(
    IProblemDetailsService problemDetailsService,
    ILogger<GlobalExceptionHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(
        HttpContext httpContext,
        Exception exception,
        CancellationToken cancellationToken)
    {
        var problemDetails = exception switch
        {
            AppException appException => CreateProblem(appException.StatusCode, appException.Code, appException.Message),
            ValidationException validationException => CreateValidationProblem(validationException),
            _ => CreateProblem(StatusCodes.Status500InternalServerError, ErrorCodes.Common.Unexpected, "Unexpected error."),
        };

        if (problemDetails.Status >= StatusCodes.Status500InternalServerError)
        {
            logger.LogError(exception, "Unhandled exception");
        }

        httpContext.Response.StatusCode = problemDetails.Status ?? StatusCodes.Status500InternalServerError;

        return await problemDetailsService.TryWriteAsync(new ProblemDetailsContext
        {
            HttpContext = httpContext,
            ProblemDetails = problemDetails,
            Exception = exception,
        });
    }

    private static ProblemDetails CreateProblem(int statusCode, string code, string detail)
    {
        var problemDetails = new ProblemDetails
        {
            Status = statusCode,
            Detail = detail,
        };
        problemDetails.Extensions["code"] = code;
        return problemDetails;
    }

    private static ProblemDetails CreateValidationProblem(ValidationException exception)
    {
        var problemDetails = CreateProblem(
            StatusCodes.Status400BadRequest,
            ErrorCodes.Common.ValidationFailed,
            "One or more validation errors occurred.");

        problemDetails.Extensions["errors"] = exception.Errors
            .GroupBy(error => JsonNamingPolicy.CamelCase.ConvertName(error.PropertyName))
            .ToDictionary(group => group.Key, group => group.Select(error => error.ErrorCode).ToArray());

        return problemDetails;
    }
}
