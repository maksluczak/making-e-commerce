using Making.Api.Common.Pagination;
using Making.Api.Modules.Admin.Dtos;

namespace Making.Api.Modules.Admin.Services;

public sealed class AdminUserService
{
    public Task<PagedResponse<AdminUserResponse>> GetAllAsync(int page, CancellationToken ct) => throw new NotImplementedException();
}
