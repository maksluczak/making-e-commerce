namespace Making.Api.Common.Errors;

public static class ErrorCodes
{
    public static class Common
    {
        public const string BadRequest = "common.bad_request";
        public const string NotFound = "common.not_found";
        public const string MethodNotAllowed = "common.method_not_allowed";
        public const string ValidationFailed = "common.validation_failed";
        public const string InvalidValue = "common.invalid_value";
        public const string TooManyRequests = "common.too_many_requests";
        public const string Unexpected = "common.unexpected";
    }

    public static class Catalog
    {
        public const string ProductNotFound = "catalog.product_not_found";
    }

    public static class Auth
    {
        public const string Unauthorized = "auth.unauthorized";
        public const string Forbidden = "auth.forbidden";
        public const string InvalidCredentials = "auth.invalid_credentials";
        public const string EmailTaken = "auth.email_taken";
        public const string SessionExpired = "auth.session_expired";
        public const string InvalidOrigin = "auth.invalid_origin";
    }

    public static class Cart
    {
        public const string ItemNotFound = "cart.item_not_found";
        public const string VariantNotFound = "cart.variant_not_found";
        public const string OutOfStock = "cart.out_of_stock";
        public const string QuantityLimit = "cart.quantity_limit";
    }

    public static class Orders
    {
        public const string NotFound = "orders.not_found";
        public const string CartEmpty = "orders.cart_empty";
        public const string OutOfStock = "orders.out_of_stock";
        public const string CannotCancel = "orders.cannot_cancel";
    }

    public static class Admin
    {
        public const string SlugTaken = "admin.slug_taken";
        public const string CategoryNotFound = "admin.category_not_found";
        public const string InvalidImage = "admin.invalid_image";
        public const string InvalidStatusChange = "admin.invalid_status_change";
    }
}
