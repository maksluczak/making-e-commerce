using Making.Api.Common.Security;
using Making.Api.Modules.Admin.Dtos;
using Making.Api.Modules.Admin.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Making.Api.Modules.Admin.Controllers;

[ApiController]
[Authorize(Policy = SecurityExtensions.AdminPolicy)]
[Route("api/v1/admin/products")]
public sealed class AdminProductsController(AdminProductService productService) : ControllerBase
{
    [HttpGet]
    public Task<IReadOnlyList<AdminProductResponse>> GetAll(CancellationToken token)
    {
        return productService.GetAllAsync(token);
    }

    [HttpPost]
    public async Task<ActionResult<AdminProductResponse>> Create(SaveProductRequest request, CancellationToken token)
    {
        var product = await productService.CreateAsync(request, token);
        return StatusCode(StatusCodes.Status201Created, product);
    }

    [HttpPut("{productId:guid}")]
    public Task<AdminProductResponse> Update(Guid productId, SaveProductRequest request, CancellationToken token)
    {
        return productService.UpdateAsync(productId, request, token);
    }

    [HttpPatch("{productId:guid}/active")]
    public async Task<NoContentResult> SetActive(Guid productId, SetActiveRequest request, CancellationToken token)
    {
        await productService.SetActiveAsync(productId, request.IsActive, token);
        return NoContent();
    }

    [HttpPost("{productId:guid}/colors")]
    public Task<AdminProductResponse> AddColor(Guid productId, AddColorRequest request, CancellationToken token)
    {
        return productService.AddColorAsync(productId, request, token);
    }

    [HttpPut("variants/{variantId:guid}/stock")]
    public async Task<NoContentResult> SetStock(Guid variantId, SetStockRequest request, CancellationToken token)
    {
        await productService.SetStockAsync(variantId, request.Stock, token);
        return NoContent();
    }

    [HttpPost("colors/{colorId:guid}/images")]
    [RequestSizeLimit(5 * 1024 * 1024)]
    public async Task<ActionResult<string>> AddImage(Guid colorId, IFormFile file, CancellationToken token)
    {
        var imageUrl = await productService.AddImageAsync(colorId, file, token);
        return StatusCode(StatusCodes.Status201Created, imageUrl);
    }
}
