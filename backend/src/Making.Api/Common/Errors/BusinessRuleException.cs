namespace Making.Api.Common.Errors;

public sealed class BusinessRuleException(string code, string? message = null) : AppException(422, code, message);
