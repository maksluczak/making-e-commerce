using Making.Api.Common.Errors;
using Making.Api.Common.Options;
using Making.Api.Common.Pagination;
using Making.Api.Common.Querying;
using Making.Api.Infrastructure.Database;
using Making.Api.Modules.Catalog.Dtos;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace Making.Api.Modules.Catalog.Services;

public sealed class CatalogService(AppDbContext db, IOptions<StorageOptions> storage)
{
    private readonly string _imageBaseUrl = storage.Value.PublicBaseUrl.TrimEnd('/') + "/";

    public async Task<PagedResponse<ProductListItemResponse>> GetProductsAsync(ProductQuery query, CancellationToken token)
    {
        var products = db.Products
            .AsNoTracking()
            .Where(p => p.IsActive)
            .WhereIf(query.Category is not null, p => p.Category.Slug == query.Category)
            .WhereIf(query.Gender is not null, p => p.Gender == query.Gender)
            .WhereIf(query.Color is not null, p => p.Colors.Any(c => c.Slug == query.Color))
            .WhereIf(query.Size is not null, p => p.Colors.Any(c => c.Variants.Any(v => v.Size == query.Size && v.Stock > 0)))
            .WhereIf(query.MinPrice is not null, p => p.Price >= query.MinPrice)
            .WhereIf(query.MaxPrice is not null, p => p.Price <= query.MaxPrice)
            .WhereIf(!string.IsNullOrWhiteSpace(query.Search), p => EF.Functions.ILike(p.Name, "%" + query.Search + "%"));

        products = query.Sort switch
        {
            ProductSort.PriceAsc => products.OrderBy(p => p.Price),
            ProductSort.PriceDesc => products.OrderByDescending(p => p.Price),
            ProductSort.Popular => products.OrderByDescending(p => p.Popularity),
            _ => products.OrderByDescending(p => p.CreatedAt)
        };

        var totalCount = await products.CountAsync(token);

        var items = await products
            .Skip((query.Page - 1) * query.PageSize)
            .Take(query.PageSize)
            .Select(p => new ProductListItemResponse(
                p.Id,
                p.Name,
                p.Slug,
                p.Price,
                p.Gender,
                p.Colors
                    .OrderBy(c => c.SortOrder)
                    .SelectMany(c => c.Images.OrderBy(i => i.SortOrder))
                    .Select(i => _imageBaseUrl + i.StorageKey)
                    .FirstOrDefault(),
                p.Colors
                    .OrderBy(c => c.SortOrder)
                    .Select(c => new ColorSwatchResponse(c.Name, c.Slug, c.HexCode))
                    .ToList()
            ))
            .ToListAsync(token);

        return new PagedResponse<ProductListItemResponse>(items, query.Page, query.PageSize, totalCount);
    }

    public async Task<ProductDetailsResponse> GetProductsBySlugAsync(string slug, CancellationToken token)
    {
        var product = await db.Products
            .AsNoTracking()
            .AsSplitQuery()
            .Where(p => p.Slug == slug && p.IsActive)
            .Select(p => new ProductDetailsResponse(
                p.Id,
                p.Name,
                p.Slug,
                p.Description,
                p.Price,
                p.Gender,
                new CategoryResponse(p.Category.Name, p.Category.Slug),
                p.Colors
                    .OrderBy(c => c.SortOrder)
                    .Select(c => new ProductColorResponse(
                        c.Id,
                        c.Name,
                        c.Slug,
                        c.HexCode,
                        c.Images.OrderBy(i => i.SortOrder).Select(i => _imageBaseUrl + i.StorageKey).ToList(),
                        c.Variants.OrderBy(v => v.Size).Select(v => new VariantResponse(
                            v.Id, v.Size, v.Stock > 0)).ToList()
                        ))
                    .ToList()
                ))
            .FirstOrDefaultAsync(token);

        return product ?? throw new NotFoundException(ErrorCodes.Catalog.ProductNotFound);
    }

    public async Task<IReadOnlyList<CategoryResponse>> GetCategoriesAsync(CancellationToken token)
    {
        return await db.Categories
            .AsNoTracking()
            .OrderBy(c => c.Name)
            .Select(c => new CategoryResponse(c.Name, c.Slug))
            .ToListAsync(token);
    }
}
