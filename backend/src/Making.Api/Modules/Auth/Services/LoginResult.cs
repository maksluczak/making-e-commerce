using Making.Api.Modules.Auth.Dtos;

namespace Making.Api.Modules.Auth.Services;

public sealed record LoginResult(UserResponse User, AuthTokens Tokens);
