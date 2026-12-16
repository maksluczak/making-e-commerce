# Making E-commerce

An online clothing shop with a customer storefront and an admin panel. Customers browse products by category, colour and size, keep a cart, and order with cash on delivery. Admins manage products, photos, stock, orders and users.

## Features

- **Catalogue:** products with colours and sizes, filtering by category and gender, search, sorting by price or date, and pagination. Filters live in the URL, so a link to a filtered list can be shared and the back button works.
- **Product page:** colour and size pickers. Sizes that are out of stock are crossed out and can't be selected.
- **Cart:** stored on the server for each account. Prices and stock are always checked by the API, and items that exceed the stock block checkout.
- **Orders:** checkout with a delivery address and cash on delivery, order history, and cancelling an order before it ships. Cancelling returns the items to stock.
- **Accounts:** email and password, with an optional "remember me". Both tokens are kept in `HttpOnly` cookies, so JavaScript never sees them, and the session refreshes itself in the background.
- **Admin panel:** create and edit products (new products stay hidden until they are published), add colours with sizes and stock, upload photos, change order status (placed → shipped → delivered, or cancelled), and list users.
- **Responsive layout** for desktop, tablet and phone.

## Tech stack

| Part | Technologies |
|---|---|
| Backend | C# 14, .NET 10, ASP.NET Core (controllers), Entity Framework Core 10, Serilog |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, lucide-react |
| Database | PostgreSQL 18 |
| Tests | xUnit v3, Testcontainers, AwesomeAssertions, Vitest, Testing Library |
| API docs | OpenAPI + Scalar (in development) |

## Run it locally

**You need:** .NET SDK 10.0.405 or newer, Node.js 22.12 or newer, and Docker for the database.

```bash
git clone https://github.com/maksluczak/making-e-commerce.git
cd making-e-commerce
```

**1. Database** (PostgreSQL on port 5433), in the `backend` directory

```bash
cd backend
cp .env.example .env # set POSTGRES_PASSWORD
docker compose -f compose.dev.yaml up -d
```

**2. Backend** (http://localhost:8080, API docs at `/scalar`), in the `backend` directory

```bash
dotnet user-secrets set --project src/Making.Api "ConnectionStrings:Default" "Host=localhost;Port=5433;Database=making;Username=making;Password=<POSTGRES_PASSWORD>"
dotnet user-secrets set --project src/Making.Api "Jwt:Secret" "<at least 32 random characters>"
dotnet tool restore
dotnet ef database update --project src/Making.Api
docker compose -f compose.dev.yaml exec -T db psql -U making -d making < dev-data/catalog.sql
dotnet run --project src/Making.Api
```

**3. Frontend** (http://localhost:3000), in a new terminal, from the repository root

```bash
cd client
npm install
npm run dev
```

The frontend sends every `/api/*` request to `http://localhost:8080`. To use another address, set `API_URL` in `client/.env.local`.

**Admin account:** register in the shop, then run the command below and log in again.

```bash
docker compose -f compose.dev.yaml exec db psql -U making -d making -c "update users set role = 'Admin' where email = 'you@example.com';"
```

## API

All paths start with `/api/v1`. Errors use the ProblemDetails format with a `code` field, for example `cart.insufficient_stock`, and validation errors list a code for each field.

| Method | Path | Access | Description |
|---|---|---|---|
| `GET` | `/products?category&gender&search&sort&page&pageSize` | public | Product list with filters and pagination |
| `GET` | `/products/{slug}` | public | One product with its colours, photos and sizes |
| `GET` | `/categories` | public | All categories |
| `POST` | `/auth/register` | public | Creates an account and logs in |
| `POST` | `/auth/login` | public | Logs in and sets both cookies. Limited to 10 attempts a minute |
| `POST` | `/auth/refresh` | cookie | Rotates the refresh token and issues a new access token |
| `POST` | `/auth/logout` | cookie | Ends the session and clears both cookies |
| `GET` | `/auth/me` | customer | The logged-in user |
| `GET` | `/cart` | customer | The user's cart with totals |
| `POST` | `/cart/items` | customer | Adds a size of a product |
| `PATCH` | `/cart/items/{id}` | customer | Changes the quantity |
| `DELETE` | `/cart/items/{id}` | customer | Removes an item |
| `POST` | `/orders` | customer | Places an order from the cart |
| `GET` | `/orders` | customer | The user's orders |
| `GET` | `/orders/{id}` | customer | One order |
| `POST` | `/orders/{id}/cancel` | customer | Cancels an order that has not shipped |
| `GET` `POST` | `/admin/products` | admin | All products, including hidden ones / creates a product |
| `GET` `PUT` | `/admin/products/{id}` | admin | One product / updates it |
| `PATCH` | `/admin/products/{id}/active` | admin | Publishes or hides a product |
| `POST` | `/admin/products/{id}/colors` | admin | Adds a colour with its sizes and stock |
| `PUT` | `/admin/products/variants/{id}/stock` | admin | Sets the stock of one size |
| `POST` | `/admin/products/colors/{id}/images` | admin | Uploads a photo (JPEG, PNG or WebP, up to 5 MB) |
| `GET` | `/admin/orders?status&page` | admin | All orders, optionally by status |
| `GET` | `/admin/orders/{id}` | admin | One order |
| `PATCH` | `/admin/orders/{id}/status` | admin | Changes the order status |
| `GET` | `/admin/users?page` | admin | All users |

Example error from `POST /cart/items`:

```json
{
  "status": 422,
  "title": "Unprocessable Entity",
  "code": "cart.insufficient_stock",
  "traceId": "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"
}
```

## Tests

```bash
cd backend && dotnet test
```

```bash
cd client && npm test
```

## Design decisions

- **Modular monolith:** one ASP.NET Core app split into Catalog, Auth, Cart, Orders and Admin modules. Each module has its own entities, DTOs, services and controllers, which keeps the code easy to follow without the cost of microservices.
- **Feature-based frontend:** `features/<name>` holds the API calls, types, context and components of one feature. `components/` only holds UI that doesn't know about the shop, and `app/` holds only routes.
- **No tokens in JavaScript:** the access token (15 minutes) and the refresh token are both `HttpOnly`, `Secure`, `SameSite=Strict` cookies. The refresh cookie is only sent to `/api/v1/auth`.
- **Refresh token rotation with reuse detection:** every refresh replaces the token. If an old token is used again, the whole session family is revoked, because the token was probably stolen.
- **One domain for the browser:** Next.js rewrites `/api/*` to the backend, so cookies are first-party and no CORS is needed. CSRF protection is `SameSite=Strict` plus an `Origin` check on every request that changes data.
- **Same login time for every email:** when an email doesn't exist, the API still checks a dummy password hash, so response time doesn't reveal which accounts exist.
- **Validation on DTOs:** DataAnnotations attributes, checked automatically by `[ApiController]`. Each rule becomes a code like `validation.max_length`, and the frontend maps codes to messages.
- **Stock that can't go negative:** placing an order lowers the stock with a conditional `UPDATE … WHERE stock >= quantity` inside a transaction, so two customers can't both buy the last item.
- **Order snapshots:** order items keep the product name, size and price from the moment of purchase, so later changes in the catalogue don't change past orders.
- **Hide instead of delete:** admins hide products instead of deleting them, so past orders keep working.
- **Safe uploads:** the image type is read from the first bytes of the file, not from its name or content type, and the server generates the file name. Photos are saved to disk in development and are meant to go to object storage (Cloudflare R2) in production.
