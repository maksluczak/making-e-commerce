using Making.Api.Common.Errors;
using Making.Api.Common.Options;
using Making.Api.Infrastructure.Database;
using Making.Api.Modules.Cart.Dtos;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;

namespace Making.Api.Modules.Cart.Services;

public sealed class CartService(AppDbContext db, IOptions<StorageOptions> storage, TimeProvider timeProvider)
{
    private readonly string _imageBaseUrl = storage.Value.PublicBaseUrl.TrimEnd('/') + "/";

    public async Task<CartResponse> GetCartAsync(Guid userId, CancellationToken token)
    {
        var items = await db.CartItems
            .AsNoTracking()
            .Where(i => i.Cart.UserId == userId)
            .Select(i => new CartItemResponse(
                i.Id,
                i.ProductVariantId,
                i.ProductVariant.ProductColor.Product.Name,
                i.ProductVariant.ProductColor.Product.Slug,
                i.ProductVariant.ProductColor.Name,
                i.ProductVariant.Size,
                i.ProductVariant.ProductColor.Images
                    .OrderBy(img => img.SortOrder)
                    .Select(img => _imageBaseUrl + img.StorageKey)
                    .FirstOrDefault(),
                i.ProductVariant.ProductColor.Product.Price,
                i.Quantity,
                i.ProductVariant.ProductColor.Product.Price * i.Quantity,
                i.ProductVariant.Stock >= i.Quantity
            ))
            .ToListAsync(token);

        return new CartResponse(items, items.Sum(i => i.LineTotal));
    }

    public async Task<CartResponse> AddItemAsync(Guid userId, AddCartItemRequest request, CancellationToken token)
    {
        var variant = await db.ProductVariants
            .Where(v => v.Id == request.VariantId && v.ProductColor.Product.IsActive)
            .FirstOrDefaultAsync(token) ?? throw new NotFoundException(ErrorCodes.Cart.VariantNotFound);

        var cart = await db.Carts
            .Where(c => c.UserId == userId)
            .Include(c => c.Items)
            .FirstOrDefaultAsync(token);

        if (cart is null)
        {
            cart = new Entities.Cart
            {
                UserId = userId,
                UpdatedAt = timeProvider.GetUtcNow().UtcDateTime
            };
            db.Carts.Add(cart);
        }

        var existing = cart.Items.FirstOrDefault(i => i.ProductVariantId == request.VariantId);
        var newQuantity = (existing?.Quantity ?? 0) + request.Quantity;

        if (newQuantity > 10)
        {
            throw new BusinessRuleException(ErrorCodes.Cart.QuantityLimit);
        }
        if (newQuantity > variant.Stock)
        {
            throw new ConflictException(ErrorCodes.Cart.OutOfStock);
        }

        if (existing is null)
        {
            cart.Items.Add(new Entities.CartItem
            {
                ProductVariantId = variant.Id,
                Quantity = newQuantity
            });
        }
        else
        {
            existing.Quantity = newQuantity;
        }
        cart.UpdatedAt = timeProvider.GetUtcNow().UtcDateTime;
        await db.SaveChangesAsync(token);

        return await GetCartAsync(userId, token);
    }

    public async Task<CartResponse> UpdateItemAsync(Guid userId, Guid itemId, UpdateCartItemRequest request, CancellationToken token)
    {
        var item = await db.CartItems
            .Where(i => i.Id == itemId && i.Cart.UserId == userId)
            .Include(i => i.ProductVariant)
            .Include(i => i.Cart)
            .FirstOrDefaultAsync(token) ?? throw new NotFoundException(ErrorCodes.Cart.ItemNotFound);

        if (request.Quantity > item.ProductVariant.Stock)
        {
            throw new ConflictException(ErrorCodes.Cart.OutOfStock);
        }
        item.Quantity = request.Quantity;
        item.Cart.UpdatedAt = timeProvider.GetUtcNow().UtcDateTime;
        await db.SaveChangesAsync(token);

        return await GetCartAsync(userId, token);
    }

    public async Task<CartResponse> RemoveItemAsync(Guid userId, Guid itemId, CancellationToken token)
    {
        var item = await db.CartItems
            .Where(i => i.Id == itemId && i.Cart.UserId == userId)
            .Include(i => i.Cart)
            .FirstOrDefaultAsync(token) ?? throw new NotFoundException(ErrorCodes.Cart.ItemNotFound);

        db.CartItems.Remove(item);
        item.Cart.UpdatedAt = timeProvider.GetUtcNow().UtcDateTime;
        await db.SaveChangesAsync(token);

        return await GetCartAsync(userId, token);
    }
}
