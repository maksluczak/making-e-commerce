namespace Making.Api.Common.Errors;

public abstract class AppException(int statusCode, string code, string? message = null) : Exception(message ?? code)
{
    public int StatusCode { get; } = statusCode;
    public string Code { get; } = code;
}
