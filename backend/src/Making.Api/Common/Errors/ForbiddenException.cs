namespace Making.Api.Common.Errors;

public sealed class ForbiddenException(string code) : AppException(403, code);
