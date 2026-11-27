# FashionHub E-Commerce

![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?logo=nestjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-4169E1?logo=postgresql&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

FashionHub is an academic fashion e-commerce application with a Sprint 1 architecture and a complete Sprint 2 catalog administration backend.

Sprint 2 provides the database foundation and protected administration APIs for categories, products, variants, sellable SKUs, pricing, inventory, assets, and product specifications.

## Table of Contents

- [Implemented Features](#implemented-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Database Setup](#database-setup)
- [Running the Application](#running-the-application)
- [Administration API](#administration-api)
- [Testing](#testing)
- [Seed Data](#seed-data)
- [Documentation](#documentation)
- [Project Status](#project-status)
- [Sprint 3 Preview](#sprint-3-preview)

## Implemented Features

- Hierarchical category management with circular-parent prevention.
- Product creation, updates, status management, and category assignment.
- Product variants represented by structured option values.
- SKU creation with independent pricing and inventory.
- Database constraints for unique slugs, unique SKU codes, and non-negative stock.
- JWT authentication and administrator-role authorization.
- SKU-aware cart and order relationships for future integration.
- Reproducible PostgreSQL seed data.
- Zod-based request validation and consistent JSON responses.
- Automated unit and authorization tests.

## Technology Stack

| Area | Technology |
|---|---|
| Backend | NestJS 11 |
| Language | TypeScript 5 |
| Database | PostgreSQL 14+ |
| Database driver | `pg` |
| Validation | Zod |
| Authentication | JWT |
| Password hashing | bcryptjs |
| Testing | Jest and ts-jest |

## Project Structure

```text
fashion-e-commerce-assignment/
├── docs/
│   ├── SPRINT_1.md
│   └── SPRINT_2.md
├── migrations/
│   └── 001_sprint2_catalog.sql
├── scripts/
│   ├── migrate.js
│   └── seed.js
├── src/
│   ├── admin/
│   ├── auth/
│   ├── common/
│   ├── database/
│   ├── app.module.ts
│   └── main.ts
├── test/
├── .env.example
├── nest-cli.json
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- PostgreSQL 14 or newer

### Installation

```bash
npm install
```

Create a local environment file:

```bash
copy .env.example .env
```

Configure `.env` before starting the application:

```dotenv
PORT=3000
DATABASE_URL=postgresql://fashionhub:fashionhub@localhost:5432/fashionhub
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=1h
```

> Never commit `.env`, database credentials, JWT secrets, or production API keys.

## Database Setup

Create a PostgreSQL database and ensure `DATABASE_URL` points to it, then run:

```bash
npm run migration
npm run seed
```

The migration creates the users, category, product, variant, SKU, asset, cart, and order tables required by the implementation.

## Running the Application

Development mode:

```bash
npm run start:dev
```

Production-style build:

```bash
npm run build
npm start
```

The default API base URL is:

```text
http://localhost:3000/api/v1
```

## Administration API

Administrative endpoints require:

```http
Authorization: Bearer <JWT>
Content-Type: application/json
```

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/admin/categories` | Create a category |
| PATCH | `/api/v1/admin/categories/:id` | Update or deactivate a category |
| GET | `/api/v1/admin/categories` | Retrieve the category tree |
| POST | `/api/v1/admin/products` | Create a draft product |
| PATCH | `/api/v1/admin/products/:id` | Update a product |
| GET | `/api/v1/admin/products` | Retrieve administrative products |
| POST | `/api/v1/admin/products/:id/variants` | Create a product variant |
| POST | `/api/v1/admin/products/:id/skus` | Create a sellable SKU |
| PATCH | `/api/v1/admin/skus/:id` | Update SKU price, stock, or status |

Request and response examples are available in [docs/SPRINT_2.md](docs/SPRINT_2.md).

## Testing

Run the automated test suite:

```bash
npm test
```

Available verification includes:

- Build validation
- Request validation
- Administrator authorization
- Catalog service behavior
- Product publication rules
- SKU-to-product validation
- Duplicate database error mapping

## Seed Data

The seed command creates reproducible local development data:

- Two categories: Footwear and Men's Shoes
- Three products: Running Shoes, Casual Sneakers, and Formal Shoes
- Five valid SKUs
- Multiple valid variants
- A zero-stock SKU for demonstrating unavailable inventory
- A local administrator account

Local administrator account:

```text
Email: admin@fashionhub.local
Password: Admin123!
```

Change or remove the development account before deployment.

## Documentation

- [Sprint 1 Architecture](docs/SPRINT_1.md)
- [Sprint 2 Implementation Guide](docs/SPRINT_2.md)

## Project Status

### Verified

- TypeScript/NestJS build passes.
- Jest suite passes with 3 suites and 14 tests.
- VS Code reports no source diagnostics.

### Environment-dependent

Live PostgreSQL migration, seed execution, and database integration testing require a running PostgreSQL instance. These steps have not been verified in the current environment.

## Sprint 3 Preview

Sprint 3 may build on this catalog foundation with:

- Dynamic product specifications
- Image and asset uploads
- Public catalog endpoints
- Product search
- Publication workflows
- SKU-aware cart integration
- Catalog checkout and order pricing
