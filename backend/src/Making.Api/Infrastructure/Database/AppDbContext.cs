using Microsoft.EntityFrameworkCore;

namespace Making.Api.Infrastructure.Database;

public sealed class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options);
