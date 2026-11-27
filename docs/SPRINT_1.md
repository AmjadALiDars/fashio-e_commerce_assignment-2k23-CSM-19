# E-Commerce Project – Sprint 1

## System Architecture & Scope

| Project Detail | Value |
|---|---|
| Project name | FashionHub |
| Sprint name | Sprint 1 – Architecture and Database Design |
| Subject name | E Commerce  |
| Document purpose | Establish the system scope, MVP workflows, technology choices, and normalized relational database design for Sprint 1 |

### Project Overview

FashionHub is an academic fashion e-commerce platform for discovering, selecting, and purchasing clothing and accessories online. The platform will serve customers through a web storefront and administrators through a management interface.

The project information did not specify a real business name or domain. This document therefore assumes a general **fashion retail** business operating through a web application. The assumptions, scope, and exclusions below are explicitly identified as project assumptions rather than compulsory requirements.

## Section 1: Target Audience & Market Focus

### 1.1 Primary Target Audience

The primary users are:

- Fashion-conscious consumers aged approximately 18–45 who purchase apparel and accessories online.
- Occasional and repeat shoppers who expect clear product information, easy navigation, secure checkout, and order tracking.
- Store administrators who maintain the product catalog, inventory, and order status.

Customer characteristics include varying technical familiarity, mobile and desktop use, and willingness to purchase from a responsive and trusted interface. Consumer requirements include transparent prices, accurate inventory, secure personal data handling, and reliable order confirmation.

### 1.2 User Personas

| Persona | User type | Goals | Needs | Challenges | Expected system interaction |
|---|---|---|---|---|---|
| Maya Chen | Customer, repeat shopper | Quickly find suitable styles and reorder preferred items | Search, category filters, saved account, accurate stock | Limited time and uncertain sizing | Registers or logs in, browses and filters the catalog, adds items to a cart, and completes checkout |
| Daniel Morris | Customer, occasional shopper | Buy a gift or seasonal outfit | Clear descriptions, dependable delivery information, simple checkout | Infrequent use and low platform familiarity | Uses a category or search result, reviews products, creates an account or signs in, and confirms an order |
| Priya Shah | Store administrator | Keep products, stock, and order processing accurate | Efficient inventory editing and order visibility | Frequent catalog updates and stock synchronization | Signs in through the admin interface, creates or updates products and categories, adjusts inventory, and changes order status |

### 1.3 Core Problem Statement

Small fashion retailers often lack an accessible, organized digital channel that combines product discovery, inventory control, cart management, and order processing. Customers experience this problem as difficulty finding products, uncertain availability, fragmented checkout, and delayed order information. Administrators experience it as inefficient manual inventory and order management.

The problem is important because poor catalog organization and stock information can reduce customer trust and create canceled or incorrect orders. FashionHub will provide a unified catalog, secure account area, cart and checkout workflow, persistent order records, and administrative inventory controls.

### 1.4 Domain Scope

**Business category:** Online fashion retail.

**Products:** Clothing and accessories such as tops, trousers, dresses, jackets, shoes, and bags.

**Target market:** Individual consumers purchasing fashion products for personal use.

**Business boundaries:** This sprint covers a single-warehouse online store. It does not attempt to implement multiple vendor marketplaces, physical-store point-of-sale operations, or international tax and customs processing.

**Included functionality:**

- Customer registration and authentication
- Product catalog browsing and search
- Category-based organization
- Shopping cart management
- Checkout and order creation
- Payment gateway integration at a boundary level
- Administrative product, inventory, and order management

**Excluded functionality:**

- Social commerce and live shopping
- Customer reviews and wish lists
- Promotions, coupons, and loyalty points
- Real-time delivery tracking
- Multiple warehouses and supplier portals
- Marketplace seller accounts
- Native mobile applications

These exclusions keep the MVP realistic for an academic semester.

## Section 2: Minimum Viable Product (MVP) Feature Scope

### 2.1 Primary Feature Matrix

| Category | Feature Name | Description | Priority |
|---|---|---|---|
| Account | Authentication and User Registration | Allows customers to create accounts, authenticate securely, and access customer or administrator capabilities. | High (MVP) |
| Catalog | Product Catalog and Search | Lists products and categories; supports product lookup and basic text search. | High (MVP) |
| Cart | Shopping Cart Management | Creates or updates a customer cart and allows items, quantities, and prices to be managed. | High (MVP) |
| Ordering | Checkout and Order Processing | Converts a valid cart into an order, records delivery and order information, and calls the payment gateway. | High (MVP) |
| Administration | Admin Inventory Management | Allows administrators to create and edit products and categories and update stock. | High (MVP) |
| Administration | Order Status Management | Allows administrators to view orders and change status from processing to shipped or completed/canceled. | Medium (MVP) |

### 2.2 Feature and Workflow Details

**Authentication and User Registration**

- Purpose: Protect account data and distinguish customer and administrator actions.
- Responsible user: Customer or administrator.
- Functionality: Account creation, login, password validation, role-based authorization, and session or token management.
- Workflow: The customer registers, validates credentials, signs in, and receives access based on the assigned role.
- Future enhancement: Social login, password recovery, email verification, and multifactor authentication.

**Product Catalog and Search**

- Purpose: Help users discover available fashion products.
- Responsible user: Customer; administrators maintain catalog data.
- Functionality: Product listing, category browsing, basic keyword search, product detail display, and available-stock display.
- Workflow: The customer opens a category or search page, selects a product, and views its details.
- Future enhancement: Advanced filters, sorting, recommendations, and customer reviews.

**Shopping Cart Management**

- Purpose: Group selected products before checkout.
- Responsible user: Customer.
- Functionality: Add or remove products, increase or decrease quantity, validate stock, and calculate an estimated total.
- Workflow: The customer adds products, reviews quantities and availability, and proceeds when the cart is valid.
- Future enhancement: Saved carts across devices and persistent guest carts.

**Checkout and Order Processing**

- Purpose: Establish an auditable purchase record.
- Responsible user: Customer.
- Functionality: Collect delivery information, calculate the order total, invoke a payment provider, and create a confirmed order.
- Workflow: The customer confirms the cart, provides delivery details, chooses a payment method, and submits the order.
- Future enhancement: Tax localization, delivery estimates, coupons, and refunds.

**Admin Inventory Management**

- Purpose: Keep products and stock accurate.
- Responsible user: Administrator.
- Functionality: Create and edit products and categories, set prices and descriptions, and adjust inventory.
- Workflow: An administrator signs in, opens the management interface, updates a product or category, and saves the change.
- Future enhancement: Bulk imports, supplier integrations, and stock reservations.

**Order Status Management**

- Purpose: Let administrators communicate fulfillment progress.
- Responsible user: Administrator.
- Functionality: View customer orders and update the status.
- Workflow: An administrator identifies an order, changes its status, and saves the update.
- Future enhancement: Automated notifications and delivery integration.

### 2.3 MVP Customer Workflow

1. The customer visits the FashionHub storefront.
2. The customer registers or signs in.
3. The customer browses categories or searches for a product.
4. The customer selects a product and reviews details and availability.
5. The customer adds one or more products to the cart.
6. The customer reviews quantities and the estimated total.
7. The customer proceeds to checkout.
8. The customer enters delivery information.
9. The customer selects a payment method.
10. The system validates the cart and creates a payment attempt.
11. The system creates an order and order items after successful payment.
12. The customer receives an order confirmation.
13. The administrator manages products, inventory, and order status.

## Section 3: Tech Stack Selection & Justification

### 3.1 Frontend Framework

**Selected technology: React with TypeScript.**

React provides reusable components and a suitable ecosystem for a responsive product catalog, cart, checkout, and administrative interface. TypeScript adds compile-time validation and improves maintainability across shared API models and component props.

Next.js is an alternative that offers routing and server-side rendering, while plain HTML and JavaScript is simpler but less maintainable for a multi-page interactive application. React is preferred because it cleanly separates reusable components and is supported by established testing and state-management tools.

### 3.2 Backend Infrastructure

**Selected technology: Node.js with NestJS and TypeScript.**

NestJS provides structured modules, dependency injection, validation, and decorators for REST API development. Its server-side architecture can centralize authentication, authorization, cart rules, order creation, and stock validation.

Express is a simpler alternative, and Spring Boot is more established for large Java systems. NestJS is preferred for an academic team because it adds architectural structure without requiring a separate language or large enterprise framework; PostgreSQL remains its stateful data store.

### 3.3 Database Management System

**Selected technology: PostgreSQL.**

PostgreSQL is a relational database suited to users, products, carts, orders, and order items. Its foreign keys, constraints, transactions, and `DECIMAL` type preserve referential integrity and financial accuracy.

Transactions are especially important for checkout: order and order-item creation should occur atomically, with stock updates remaining consistent. PostgreSQL also provides a clear migration and indexing path; it is preferable to MongoDB for this interconnected, transaction-oriented MVP.

### 3.4 Caching & Asynchronous Processing

Redis and a background job runner are optional recommendations, not compulsory Sprint 1 requirements. Redis could cache catalog queries and short-lived sessions if measured load justifies it. A queue could process confirmation emails or post-payment tasks outside the request-response cycle.

Redis and a queue are excluded from the mandatory MVP implementation because Sprint 1 must establish the core architecture and database design. Introducing them before identifying real traffic or failure characteristics would add operational complexity without demonstrated need.

### 3.5 Technology Comparison

| Area | Selected technology | Alternative | Justification |
|---|---|---|---|
| Frontend | React + TypeScript | Next.js | React provides a component architecture and is sufficient for this MVP; Next.js would add rendering features not required at this stage |
| Frontend | React + TypeScript | HTML/CSS/JavaScript | The framework improves reuse and type safety for shared catalog and cart interfaces |
| Backend | Node.js + NestJS | Express.js | NestJS provides stronger default structure, validation, and modular organization |
| Backend | Node.js + NestJS | Spring Boot | Spring Boot is powerful but less aligned with a TypeScript team and adds heavier setup |
| Database | PostgreSQL | MySQL | Both are relational; PostgreSQL is selected for strong constraints and advanced SQL support |
| Database | PostgreSQL | MongoDB | MongoDB is less appropriate where foreign keys, transactions, and normalized relationships are central |
| Payment | External payment gateway API | Direct card processing | The gateway limits the application's exposure to sensitive card data and provides tested payment services |

## Section 4: Entity-Relationship Diagram (ERD)

### 4.1 Entity Descriptions

| Entity | Purpose |
|---|---|
| USERS | Stores authentication identity, profile data, and role for customers and administrators |
| CATEGORIES | Organizes products into named retail categories |
| PRODUCTS | Stores the sellable product's description, price, and inventory |
| CART | Represents a customer's active shopping cart |
| CART_ITEMS | Associates a cart with products and records quantity |
| ORDERS | Represents a checkout result and delivery/payment summary |
| ORDER_ITEMS | Associates an order with products and preserves purchased quantity and price |

### 4.2 Database Attributes

#### USERS

| Attribute | SQL data type | Key | NULL constraint | UNIQUE constraint | Default |
|---|---|---|---|---|---|
| `id` | BIGINT | PK | NOT NULL | Yes by PK | Generated by database |
| `email` | VARCHAR(255) | - | NOT NULL | UNIQUE | None |
| `password_hash` | VARCHAR(255) | - | NOT NULL | No | None |
| `full_name` | VARCHAR(255) | - | NOT NULL | No | None |
| `role` | VARCHAR(20) | - | NOT NULL | No | `'CUSTOMER'` |
| `created_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |
| `updated_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |

#### CATEGORIES

| Attribute | SQL data type | Key | NULL constraint | UNIQUE constraint | Default |
|---|---|---|---|---|---|
| `id` | BIGINT | PK | NOT NULL | Yes by PK | Generated by database |
| `name` | VARCHAR(100) | - | NOT NULL | UNIQUE | None |
| `description` | TEXT | - | NULL | No | None |
| `created_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |

#### PRODUCTS

| Attribute | SQL data type | Key | NULL constraint | UNIQUE constraint | Default |
|---|---|---|---|---|---|
| `id` | BIGINT | PK | NOT NULL | Yes by PK | Generated by database |
| `category_id` | BIGINT | FK → CATEGORIES(id) | NOT NULL | No | None |
| `name` | VARCHAR(255) | - | NOT NULL | No | None |
| `description` | TEXT | - | NULL | No | None |
| `price` | DECIMAL(12,2) | - | NOT NULL | No | None |
| `stock_quantity` | INTEGER | - | NOT NULL | No | `0` |
| `is_active` | BOOLEAN | - | NOT NULL | No | `TRUE` |
| `created_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |
| `updated_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |

A check constraint should ensure `stock_quantity >= 0` and `price >= 0`.

#### CART

| Attribute | SQL data type | Key | NULL constraint | UNIQUE constraint | Default |
|---|---|---|---|---|---|
| `id` | BIGINT | PK | NOT NULL | Yes by PK | Generated by database |
| `user_id` | BIGINT | FK → USERS(id) | NOT NULL | UNIQUE | None |
| `created_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |
| `updated_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |

The MVP uses at most one active cart per authenticated customer. A UNIQUE constraint on `CART.user_id` enforces this 1:1 relationship at the database level.

#### CART_ITEMS

| Attribute | SQL data type | Key | NULL constraint | UNIQUE constraint | Default |
|---|---|---|---|---|---|
| `id` | BIGINT | PK | NOT NULL | Yes by PK | Generated by database |
| `cart_id` | BIGINT | FK → CART(id) | NOT NULL | Composite UNIQUE(cart_id, product_id) | None |
| `product_id` | BIGINT | FK → PRODUCTS(id) | NOT NULL | Composite UNIQUE(cart_id, product_id) | None |
| `quantity` | INTEGER | - | NOT NULL | No | `1` |
| `added_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |

A check constraint should ensure `quantity > 0`.

#### ORDERS

| Attribute | SQL data type | Key | NULL constraint | UNIQUE constraint | Default |
|---|---|---|---|---|---|
| `id` | BIGINT | PK | NOT NULL | Yes by PK | Generated by database |
| `user_id` | BIGINT | FK → USERS(id) | NOT NULL | No | None |
| `delivery_address` | TEXT | - | NOT NULL | No | None |
| `payment_reference` | VARCHAR(255) | - | NULL | UNIQUE | None |
| `total_amount` | DECIMAL(12,2) | - | NOT NULL | No | None |
| `status` | VARCHAR(20) | - | NOT NULL | No | `'PENDING'` |
| `created_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |
| `updated_at` | TIMESTAMP | - | NOT NULL | No | `CURRENT_TIMESTAMP` |

The status domain can be restricted by a database check constraint or application enum.

#### ORDER_ITEMS

| Attribute | SQL data type | Key | NULL constraint | UNIQUE constraint | Default |
|---|---|---|---|---|---|
| `id` | BIGINT | PK | NOT NULL | Yes by PK | Generated by database |
| `order_id` | BIGINT | FK → ORDERS(id) | NOT NULL | Composite UNIQUE(order_id, product_id) | None |
| `product_id` | BIGINT | FK → PRODUCTS(id) | NOT NULL | Composite UNIQUE(order_id, product_id) | None |
| `quantity` | INTEGER | - | NOT NULL | No | `1` |
| `unit_price` | DECIMAL(12,2) | - | NOT NULL | No | None |

A check constraint should ensure `quantity > 0` and `unit_price >= 0`.

### 4.3 Relationship Definitions

| Cardinality | Relationship | Implementation |
|---|---|---|
| 1:1 | USERS → CART | A user may have at most one active cart, while each cart belongs to one user |
| 1:N | USERS → ORDERS | A user may place many orders; each order belongs to one user |
| 1:N | CATEGORIES → PRODUCTS | A category contains many products; each product belongs to one category |
| 1:N | CART → CART_ITEMS | A cart contains many cart items; each cart item belongs to one cart |
| 1:N | PRODUCTS → CART_ITEMS | A product may occur in many cart items, while each cart item references one product |
| 1:N | ORDERS → ORDER_ITEMS | An order contains many order items; each order item belongs to one order |
| 1:N | PRODUCTS → ORDER_ITEMS | A product may occur in many order items; each order item references one product |

The 1:1 relationship is implemented by the UNIQUE constraint on `CART.user_id`. A user can exist before a cart is created, so participation from USERS is optional.

**Many-to-many relationships:**

- **CART ↔ PRODUCTS** is implemented by `CART_ITEMS`. The pair `(cart_id, product_id)` is unique.
- **ORDERS ↔ PRODUCTS** is implemented by `ORDER_ITEMS`. The pair `(order_id, product_id)` is unique.

`ORDER_ITEMS` is an associative entity because it carries purchase-specific data: quantity and historical `unit_price`.

### 4.4 Mermaid ER Diagram

```mermaid
erDiagram
    USERS {
        BIGINT id PK
        VARCHAR email
        VARCHAR password_hash
        VARCHAR full_name
        VARCHAR role
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    CATEGORIES {
        BIGINT id PK
        VARCHAR name
        TEXT description
        TIMESTAMP created_at
    }

    PRODUCTS {
        BIGINT id PK
        BIGINT category_id FK
        VARCHAR name
        TEXT description
        DECIMAL price
        INTEGER stock_quantity
        BOOLEAN is_active
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    CART {
        BIGINT id PK
        BIGINT user_id FK
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    CART_ITEMS {
        BIGINT id PK
        BIGINT cart_id FK
        BIGINT product_id FK
        INTEGER quantity
        TIMESTAMP added_at
    }

    ORDERS {
        BIGINT id PK
        BIGINT user_id FK
        TEXT delivery_address
        VARCHAR payment_reference
        DECIMAL total_amount
        VARCHAR status
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    ORDER_ITEMS {
        BIGINT id PK
        BIGINT order_id FK
        BIGINT product_id FK
        INTEGER quantity
        DECIMAL unit_price
    }

    USERS o|--|| CART : "owns"
    USERS ||--o{ ORDERS : "places"
    CATEGORIES ||--o{ PRODUCTS : "contains"
    CART ||--o{ CART_ITEMS : "contains"
    PRODUCTS ||--o{ CART_ITEMS : "is_added_as"
    ORDERS ||--o{ ORDER_ITEMS : "contains"
    PRODUCTS ||--o{ ORDER_ITEMS : "is_purchased_as"
```

### 4.5 Database Normalization

**First Normal Form (1NF):**

Every table stores atomic values in columns. Repeating product or order data is not stored in comma-separated fields. Items are separated into `CART_ITEMS` and `ORDER_ITEMS`.

**Second Normal Form (2NF):**

All non-key attributes depend on the complete primary key. Composite uniqueness is used for item pairs, while item quantity and price depend on the item entity. Product details remain in `PRODUCTS`, not in cart or order item tables.

**Third Normal Form (3NF):**

Category information is stored once in `CATEGORIES`; it is referenced through `category_id`. Customer identity is stored once in `USERS`; cart and order records reference that identity instead of repeating profile fields. Order item `unit_price` is retained only because it is transaction-specific historical data, not a duplicated copy of current product price.

### 4.6 Database Design Validation

| Validation criterion | Status | Result |
|---|---|---|
| Foreign keys reference existing primary keys | Pass | All foreign keys target `USERS.id`, `CATEGORIES.id`, `PRODUCTS.id`, `CART.id`, or `ORDERS.id` |
| Relationship cardinalities are correct | Pass | 1:N relationships are shown in Mermaid and implemented by foreign keys |
| No unnecessary duplicate attributes | Pass | User and category data are stored once; only purchase-history prices are intentionally denormalized |
| Historical purchase prices are preserved | Pass | `ORDER_ITEMS.unit_price` records the price at purchase |
| Cart items reference products and carts | Pass | `CART_ITEMS.cart_id` and `CART_ITEMS.product_id` are foreign keys |
| Financial columns use DECIMAL | Pass | `PRODUCTS.price`, `ORDERS.total_amount`, and `ORDER_ITEMS.unit_price` use `DECIMAL(12,2)` |
| Required entities are included | Pass | USERS, PRODUCTS, CATEGORIES, ORDERS, ORDER_ITEMS, CART, and CART_ITEMS are present |

## Section 5: High-Level System Architecture

```mermaid
flowchart LR
    Customer["Customer Interface<br/>React + TypeScript"]
    Admin["Admin Interface<br/>React + TypeScript"]
    API["Backend/API Layer<br/>Node.js + NestJS"]
    Auth["Authentication & Authorization"]
    DB["Database<br/>PostgreSQL"]
    Payment["Payment Gateway<br/>External API"]

    Customer --> API
    Admin --> API
    API --> Auth
    Auth --> DB
    API --> DB
    API --> Payment
    Payment --> API
```

The customer and administrator interfaces communicate only through the backend API. Authentication and authorization are enforced in the backend before protected operations reach PostgreSQL. The payment gateway is called for checkout but remains outside the application database.

## Section 6: Final Requirement-Compliance Checklist

| Requirement | Compliance |
|---|---|
| Project overview and system scope | Complete |
| Target audience and user personas | Complete |
| Core problem and domain scope | Complete |
| 4–6 primary MVP workflows | Complete: six feature workflows |
| Frontend, backend, database, optional caching, and comparisons | Complete |
| All seven mandatory entities | Complete |
| Entity descriptions and attributes | Complete |
| PK, FK, NULL, UNIQUE, and default constraints | Complete |
| Relationship cardinalities | Complete |
| Mermaid ER diagram | Complete |
| 1NF, 2NF, and 3NF decisions | Complete |
| Database design validation | Complete |
| High-level architecture diagram | Complete |
| GitHub-ready Markdown formatting | Complete |

## Section 7: GitHub Repository Submission Instructions

Recommended repository layout:

```text
fashion-ecommerce/
├── README.md
├── SPRINT_1.md
└── docs/
    └── diagrams/
```

Submission steps:

1. Place this document at the repository root as `SPRINT_1.md`.
2. Commit the file to the main branch or the branch specified by the instructor.
3. Verify that both Mermaid diagrams render through GitHub's Markdown preview.
4. Review the tables for line wrapping and the ERD for relationship accuracy.
5. Push the branch and submit the repository or pull-request URL.
