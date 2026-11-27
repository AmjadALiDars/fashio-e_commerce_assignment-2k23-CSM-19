# Sprint 2 – Catalog Data Foundation

## 1. Sprint Goal and Scope Boundary

Sprint 2 creates the database and authenticated administration foundation for a fashion e-commerce catalog. It implements category hierarchy, products, variants, sellable SKUs, inventory, catalog assets, and product specifications.

Image upload, public catalog APIs, search, dynamic specification administration, publication automation, and cart checkout are outside this sprint.

## 2. Sprint 1 Decisions Reused or Changed

The Sprint 1 React + TypeScript frontend, NestJS + TypeScript backend, PostgreSQL database, and fashion retail assumptions are reused. PostgreSQL and NestJS are implemented even though the original workspace did not contain an existing source repository.

Sprint 2 extends the Sprint 1 entities and makes catalog selection SKU-aware:

- `CART_ITEMS` gains a required `sku_id` reference for exact variant selection.
- `ORDER_ITEMS` gains a required `sku_id` reference for historical SKU identity.
- `PRODUCTS` gains `slug`, `status`, and JSONB `specifications`.
- `CATEGORIES` gains `parent_id`, `slug`, and `is_active`.
- Each product uses one canonical category.
- Future cart and order modules must select a SKU, not only a product.

## 3. Updated ERD and Data Dictionary

```mermaid
erDiagram
    USERS ||--o| CARTS : owns
    USERS ||--o{ ORDERS : places
    CATEGORIES o|--o{ CATEGORIES : parent_of
    CATEGORIES ||--o{ PRODUCTS : contains
    PRODUCTS ||--o{ VARIANTS : has
    VARIANTS ||--o{ SKUS : sells
    PRODUCTS ||--o{ ASSETS : has
    PRODUCTS o|--o{ CART_ITEMS : referenced_by
    SKUS o|--o{ CART_ITEMS : selected_as
    CARTS ||--o{ CART_ITEMS : contains
    PRODUCTS o|--o{ ORDER_ITEMS : referenced_by
    SKUS o|--o{ ORDER_ITEMS : selected_as
    ORDERS ||--o{ ORDER_ITEMS : contains

    USERS {
        BIGINT id PK
        VARCHAR email UK
        VARCHAR password_hash
        VARCHAR full_name
        VARCHAR role
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    CATEGORIES {
        BIGINT id PK
        BIGINT parent_id FK
        VARCHAR name
        VARCHAR slug UK
        BOOLEAN is_active
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    PRODUCTS {
        BIGINT id PK
        BIGINT category_id FK
        VARCHAR name
        VARCHAR slug UK
        TEXT description
        VARCHAR status
        JSONB specifications
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    VARIANTS {
        BIGINT id PK
        BIGINT product_id FK
        JSONB option_values
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    SKUS {
        BIGINT id PK
        BIGINT variant_id FK
        VARCHAR sku_code UK
        DECIMAL price
        INTEGER stock_quantity
        BOOLEAN is_active
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    ASSETS {
        BIGINT id PK
        BIGINT product_id FK
        BIGINT variant_id FK
        VARCHAR storage_key
        VARCHAR url
        VARCHAR role
        VARCHAR alt_text
        INTEGER sort_order
        TIMESTAMP created_at
    }
    CARTS {
        BIGINT id PK
        BIGINT user_id FK UK
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    CART_ITEMS {
        BIGINT id PK
        BIGINT cart_id FK
        BIGINT product_id FK
        BIGINT sku_id FK
        INTEGER quantity
        TIMESTAMP added_at
    }
    ORDERS {
        BIGINT id PK
        BIGINT user_id FK
        TEXT delivery_address
        VARCHAR payment_reference UK
        DECIMAL total_amount
        VARCHAR status
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }
    ORDER_ITEMS {
        BIGINT id PK
        BIGINT order_id FK
        BIGINT product_id FK
        BIGINT sku_id FK
        INTEGER quantity
        DECIMAL unit_price
    }
```

### Core data rules

| Entity | Primary integrity decisions |
|---|---|
| Categories | `id` is the primary key; `parent_id` is a nullable self-FK; `slug` is unique; cycle prevention is a PostgreSQL trigger; deactivation is retained without deleting children |
| Products | One canonical `category_id`; unique `slug`; status is `draft`, `active`, or `inactive`; active products require an active, in-stock SKU |
| Variants | Option values are JSONB objects; variant uniqueness is based on product plus normalized option values |
| SKUs | Unique `sku_code`; `DECIMAL(12,2)` price; non-negative stock; SKU-specific price overrides are supported |
| Assets | Placeholder schema only; assets reference products and optionally variants; image upload is not implemented |
| Specifications | JSONB object on `PRODUCTS`, reserved for validated, domain-specific key/value data |

All foreign keys use explicit `ON UPDATE CASCADE` or `ON DELETE RESTRICT`, except cart item deletion which cascades when a cart is deleted.

## 4. Administration Route Table with Examples

Every write route requires `Authorization: Bearer <JWT>` and an administrator role claim.

| Method | URL | Purpose | Success | Important errors |
|---|---|---|---|---|
| POST | `/api/v1/admin/categories` | Create category | 201 | 400, 409, 422 |
| PATCH | `/api/v1/admin/categories/:id` | Update or deactivate category | 200 | 400, 404, 409, 422 |
| GET | `/api/v1/admin/categories` | Retrieve category tree | 200 | 401, 403 |
| POST | `/api/v1/admin/products` | Create draft product | 201 | 400, 404, 409, 422 |
| PATCH | `/api/v1/admin/products/:id` | Update product content/status | 200 | 400, 404, 409, 422 |
| GET | `/api/v1/admin/products` | Retrieve products | 200 | 401, 403 |
| POST | `/api/v1/admin/products/:id/variants` | Create product variant | 201 | 400, 404, 409, 422 |
| POST | `/api/v1/admin/products/:id/skus` | Create SKU | 201 | 400, 404, 409, 422 |
| PATCH | `/api/v1/admin/skus/:id` | Update price, stock, or status | 200 | 400, 404, 422 |

Example create category request:

```json
POST /api/v1/admin/categories
Authorization: Bearer <JWT>
Content-Type: application/json

{
  "name": "Women's Shoes",
  "slug": "womens-shoes",
  "parentId": 1,
  "isActive": true
}
```

Example success response:

```json
{
  "success": true,
  "message": "Category created successfully",
  "data": {
    "id": 3,
    "name": "Women's Shoes",
    "slug": "womens-shoes",
    "parent_id": 1,
    "is_active": true
  }
}
```

Example duplicate response:

```json
{
  "success": false,
  "message": "Duplicate or conflicting resource"
}
```

## 5. Data Integrity and Authorization Decisions

- A draft product may exist without a SKU.
- An active product requires at least one active, in-stock SKU.
- Products use one canonical category.
- Deactivating a parent category does not delete or silently deactivate children. Catalog consumers must hide descendants beneath an inactive ancestor.
- Stock zero represents an out-of-stock SKU. Negative stock is rejected by application and SQL `CHECK` constraints.
- Two SKUs may share a price, but every SKU stores its own price.
- SKU-specific price overrides are supported by `SKUS.price`; product base pricing is not duplicated.
- Duplicate category slugs, product slugs, and SKU codes are blocked by database unique constraints.
- Circular category hierarchies are blocked by a PostgreSQL trigger.
- Invalid variant combinations are rejected because an SKU must reference an existing variant belonging to the requested product.
- Referenced products, variants, SKUs, and categories use `RESTRICT` deletion.
- Authorization is role-based; client-supplied data cannot set a role because the server reads the signed JWT role claim.

## 6. Seed Data and Demonstration Instructions

```bash
npm install
copy .env.example .env
npm run migration
npm run seed
npm run start:dev
```

The deterministic seed creates:

- Footwear and Men's Shoes categories.
- Running Shoes, Casual Sneakers, and Formal Shoes.
- Valid Black/Size 40 and Black/Size 41 running variants.
- Five valid SKUs overall.
- One zero-stock Casual Sneakers SKU demonstrating an unavailable combination.
- A default administrator account for local testing.

The seed administrator credentials are `admin@fashionhub.local` / `Admin123!`. These credentials are for local development only and must be changed outside development.

## 7. Test Strategy, Command, and Actual Result

Tests cover schema-oriented validation behavior, service errors, and administrator JWT authorization.

```bash
npm test
```

Verified commands:

```text
npm run build
> nest build
Build succeeded.

npm test
Test Suites: 3 passed, 3 total
Tests:       14 passed, 14 total
Time: 16.387 seconds
```

The local environment does not include a running PostgreSQL server or `psql`, so live migration and database integration execution could not be verified here. Database seed and migration commands are implemented but should be run against PostgreSQL before claiming end-to-end database verification.

## 8. Known Limitations and Sprint 3 Backlog

Unimplemented Sprint 2 scope:

- Full image upload and media storage.
- Public catalog read endpoints.
- Dynamic specification editor.
- Category deactivation history.
- Complete variant option validation beyond JSONB object shape.

Sprint 3 should implement:

- Dynamic product specifications.
- Product image and asset uploads.
- Public catalog read APIs.
- Product search.
- Publication workflows.
- Catalog-to-cart integration.
- SKU-aware cart items.
- SKU and product pricing integration.

Sprint 3 must reuse the existing products, variants, SKUs, and asset identifiers.
