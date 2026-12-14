using Making.Api.Common.Pagination;
using Making.Api.Modules.Catalog.Dtos;
using Making.Api.Modules.Catalog.Services;
using Microsoft.AspNetCore.Mvc;

namespace Making.Api.Modules.Catalog.Controllers;

[ApiController]
[Route("api/v1/products")]
public sealed class ProductsController(CatalogService catalogService) : ControllerBase
{
    [HttpGet]
    public Task<PagedResponse<ProductListItemResponse>> GetProducts([FromQuery] ProductQuery query, CancellationToken token)
    {
        return catalogService.GetProductsAsync(query, token);
    }

    [HttpGet("{slug}")]
    public Task<ProductDetailsResponse> GetProduct(string slug, CancellationToken token)
    {
        return catalogService.GetProductsBySlugAsync(slug, token);
    }
}
