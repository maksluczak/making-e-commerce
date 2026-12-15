using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Auth.Dtos;

public sealed record RegisterRequest(
    [Required, MaxLength(50)] string FirstName,
    [Required, MaxLength(50)] string LastName,
    [Required, EmailAddress, MaxLength(254)] string Email,
    [Required, Length(8, 128)] string Password
);
