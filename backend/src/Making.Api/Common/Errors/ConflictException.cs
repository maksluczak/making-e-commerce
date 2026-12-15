namespace Making.Api.Common.Errors;

public sealed class ConflictException(string code) : AppException(409, code);
