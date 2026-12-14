using Making.Api.Modules.Catalog.Dtos;
using Making.Api.Modules.Catalog.Services;
using Microsoft.AspNetCore.Mvc;

namespace Making.Api.Modules.Catalog.Controllers;

[ApiController]
[Route("api/v1/categories")]
public sealed class CategoriesController(CatalogService catalogService) : ControllerBase
{
    [HttpGet]
    public Task<IReadOnlyList<CategoryResponse>> GetCategories(CancellationToken token)
    {
        return catalogService.GetCategoriesAsync(token);
    }
}
