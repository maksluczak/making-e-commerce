using Making.Api.Modules.Auth.Entities;

namespace Making.Api.Modules.Admin.Dtos;

public sealed record AdminUserResponse(Guid Id, string Email, string FirstName, string LastName, UserRole Role, DateTime CreatedAt);
