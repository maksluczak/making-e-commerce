using System.ComponentModel.DataAnnotations;

namespace Making.Api.Modules.Auth.Dtos;

public sealed record LoginRequest(
    [Required, MaxLength(254)] string Email,
    [Required, MaxLength(128)] string Password,
    bool RememberMe
);
