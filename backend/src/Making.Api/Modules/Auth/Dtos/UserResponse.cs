using Making.Api.Modules.Auth.Entities;

namespace Making.Api.Modules.Auth.Dtos;

public sealed record UserResponse(Guid Id, string FirstName, string LastName, string Email, UserRole Role);
