namespace Making.Api.Common.Errors;

public sealed class NotFoundException(string code) : AppException(404, code);
