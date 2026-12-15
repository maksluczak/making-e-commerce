using Making.Api.Modules.Admin.Dtos;

namespace Making.Api.Modules.Admin.Services;

public sealed class AdminProductService
{
    public Task<IReadOnlyList<AdminProductResponse>> GetAllAsync(CancellationToken ct) => throw new NotImplementedException();
    public Task<AdminProductResponse> CreateAsync(SaveProductRequest request, CancellationToken ct) => throw new NotImplementedException();
    public Task<AdminProductResponse> UpdateAsync(Guid productId, SaveProductRequest request, CancellationToken ct) => throw new NotImplementedException();
    public Task SetActiveAsync(Guid productId, bool isActive, CancellationToken ct) => throw new NotImplementedException();
    public Task<AdminProductResponse> AddColorAsync(Guid productId, AddColorRequest request, CancellationToken ct) => throw new NotImplementedException();
    public Task SetStockAsync(Guid variantId, int stock, CancellationToken ct) => throw new NotImplementedException();
    public Task<string> AddImageAsync(Guid colorId, IFormFile file, CancellationToken ct) => throw new NotImplementedException();
}
