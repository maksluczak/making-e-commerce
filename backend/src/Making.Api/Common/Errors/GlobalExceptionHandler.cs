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
        var problemDetails = exception is AppException appException
            ? CreateProblem(appException.StatusCode, appException.Code, appException.Message)
            : CreateProblem(StatusCodes.Status500InternalServerError, ErrorCodes.Common.Unexpected, "Unexpected error.");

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
}
