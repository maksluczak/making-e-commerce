namespace Making.Api.Common.Errors;

public sealed class UnauthorizedException(string code) : AppException(401, code);
