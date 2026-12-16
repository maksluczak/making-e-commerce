const MESSAGES: Record<string, string> = {
    "common.unexpected": "Something went wrong. Please try again.",
    "common.bad_request": "The request was invalid.",
    "common.not_found": "Not found.",
    "common.validation_failed": "Please correct the highlighted fields.",
    "common.invalid_value": "Invalid value.",
    "common.too_many_requests": "Too many attempts. Wait a minute and try again.",

    "auth.unauthorized": "Please log in to continue.",
    "auth.forbidden": "You do not have access to this page.",
    "auth.invalid_credentials": "Incorrect email or password.",
    "auth.email_taken": "An account with this email already exists.",
    "auth.session_expired": "Your session has expired. Please log in again.",
    "auth.invalid_origin": "The request was blocked. Reload the page and try again.",

    "catalog.product_not_found": "This product is not available.",

    "cart.item_not_found": "This item is no longer in your cart.",
    "cart.variant_not_found": "This size is no longer available.",
    "cart.out_of_stock": "Not enough pieces in stock.",
    "cart.quantity_limit": "You can buy up to 10 pieces of one item.",

    "orders.not_found": "Order not found.",
    "orders.cart_empty": "Your cart is empty.",
    "orders.out_of_stock": "Some items in your cart are no longer in stock.",
    "orders.cannot_cancel": "This order can no longer be cancelled.",

    "admin.slug_taken": "This slug is already used.",
    "admin.category_not_found": "Choose an existing category.",
    "admin.invalid_image": "Upload a JPEG, PNG or WebP image up to 5 MB.",
    "admin.invalid_status_change": "This status change is not allowed.",

    "validation.required": "This field is required.",
    "validation.max_length": "This value is too long.",
    "validation.min_length": "Add at least one item.",
    "validation.length": "Wrong length.",
    "validation.range": "Value out of the allowed range.",
    "validation.email_address": "Enter a valid email address.",
    "validation.regular_expression": "Invalid format.",
    "validation.decimal_places": "Use at most 2 decimal places.",
    "validation.min_greater_than_max": "Max price must be higher than min price.",
};

export function getErrorMessage(code: string): string {
    return MESSAGES[code] ?? MESSAGES["common.unexpected"];
}
