"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogService = void 0;
const common_1 = require("@nestjs/common");
const pg_1 = require("pg");
const database_module_1 = require("../database/database.module");
const dto_1 = require("./dto");
let CatalogService = class CatalogService {
    pool;
    constructor(pool) {
        this.pool = pool;
    }
    handlePgError(error) {
        if (error.code === '23505')
            throw new common_1.ConflictException('Duplicate or conflicting resource');
        if (error.code === '23503')
            throw new common_1.BadRequestException('Referenced resource does not exist');
        if (error.code === '23514')
            throw new common_1.BadRequestException('A database constraint was violated');
        if (error.message?.includes('Circular category hierarchy') || error.message?.includes('own parent')) {
            throw new common_1.BadRequestException(error.message);
        }
        throw error;
    }
    async createCategory(body) {
        const value = dto_1.createCategorySchema.parse(body);
        try {
            const result = await this.pool.query(`INSERT INTO categories (name, slug, parent_id, is_active)
         VALUES ($1,$2,$3,$4) RETURNING *`, [value.name, value.slug, value.parentId ?? null, value.isActive ?? true]);
            return result.rows[0];
        }
        catch (error) {
            return this.handlePgError(error);
        }
    }
    async updateCategory(id, body) {
        const value = dto_1.updateCategorySchema.parse(body);
        const fields = [];
        const params = [];
        for (const [key, column] of [
            ['name', 'name'], ['slug', 'slug'], ['parentId', 'parent_id'], ['isActive', 'is_active'],
        ]) {
            if (value[key] !== undefined) {
                params.push(value[key]);
                fields.push(`${column} = $${params.length}`);
            }
        }
        if (!fields.length)
            throw new common_1.BadRequestException('At least one update field is required');
        fields.push(`updated_at = CURRENT_TIMESTAMP`);
        params.push(id);
        try {
            const result = await this.pool.query(`UPDATE categories SET ${fields.join(', ')} WHERE id = $${params.length} RETURNING *`, params);
            if (!result.rowCount)
                throw new common_1.NotFoundException('Category not found');
            return result.rows[0];
        }
        catch (error) {
            return this.handlePgError(error);
        }
    }
    async listCategories() {
        const result = await this.pool.query(`SELECT id, parent_id AS "parentId", name, slug, is_active AS "isActive", created_at, updated_at
       FROM categories ORDER BY parent_id NULLS FIRST, name`);
        const byId = new Map(result.rows.map((row) => [row.id, { ...row, children: [] }]));
        const roots = [];
        for (const row of byId.values()) {
            if (row.parentId == null)
                roots.push(row);
            else
                byId.get(row.parentId)?.children.push(row);
        }
        return roots;
    }
    async createProduct(body) {
        const value = dto_1.createProductSchema.parse(body);
        const category = await this.pool.query('SELECT id, is_active FROM categories WHERE id=$1', [value.categoryId]);
        if (!category.rowCount)
            throw new common_1.NotFoundException('Category not found');
        if (!category.rows[0].is_active)
            throw new common_1.BadRequestException('Cannot assign a product to an inactive category');
        if (value.status === 'active') {
            throw new common_1.BadRequestException('An active product requires at least one active SKU; create the SKU after creating the draft');
        }
        try {
            const result = await this.pool.query(`INSERT INTO products (category_id, name, slug, description, status, specifications)
         VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`, [value.categoryId, value.name, value.slug, value.description ?? null,
                value.status ?? 'draft', JSON.stringify(value.specifications ?? {})]);
            return result.rows[0];
        }
        catch (error) {
            return this.handlePgError(error);
        }
    }
    async updateProduct(id, body) {
        const value = dto_1.updateProductSchema.parse(body);
        if (value.categoryId !== undefined) {
            const category = await this.pool.query('SELECT is_active FROM categories WHERE id=$1', [value.categoryId]);
            if (!category.rowCount)
                throw new common_1.NotFoundException('Category not found');
            if (!category.rows[0].is_active)
                throw new common_1.BadRequestException('Cannot assign a product to an inactive category');
        }
        if (value.status === 'active') {
            const sku = await this.pool.query(`SELECT 1 FROM skus s JOIN variants v ON v.id=s.variant_id
         WHERE v.product_id=$1 AND s.is_active=true AND s.stock_quantity>0 LIMIT 1`, [id]);
            if (!sku.rowCount)
                throw new common_1.BadRequestException('An active product requires at least one active, in-stock SKU');
        }
        const fields = [];
        const params = [];
        for (const [key, column] of [
            ['categoryId', 'category_id'], ['name', 'name'], ['slug', 'slug'],
            ['description', 'description'], ['status', 'status'], ['specifications', 'specifications'],
        ]) {
            if (value[key] !== undefined) {
                params.push(key === 'specifications' ? JSON.stringify(value[key]) : value[key]);
                fields.push(`${column} = $${params.length}`);
            }
        }
        if (!fields.length)
            throw new common_1.BadRequestException('At least one update field is required');
        fields.push('updated_at = CURRENT_TIMESTAMP');
        params.push(id);
        try {
            const result = await this.pool.query(`UPDATE products SET ${fields.join(', ')} WHERE id = $${params.length} RETURNING *`, params);
            if (!result.rowCount)
                throw new common_1.NotFoundException('Product not found');
            return result.rows[0];
        }
        catch (error) {
            return this.handlePgError(error);
        }
    }
    async listProducts() {
        const result = await this.pool.query(`SELECT p.*, c.name AS category_name
       FROM products p JOIN categories c ON c.id=p.category_id
       ORDER BY p.id DESC`);
        return result.rows;
    }
    async createVariant(productId, body) {
        const value = dto_1.variantSchema.parse(body);
        const product = await this.pool.query('SELECT id FROM products WHERE id=$1', [productId]);
        if (!product.rowCount)
            throw new common_1.NotFoundException('Product not found');
        try {
            const result = await this.pool.query(`INSERT INTO variants (product_id, option_values) VALUES ($1,$2)
         ON CONFLICT (product_id, (md5(option_values::text))) DO UPDATE SET option_values=EXCLUDED.option_values
         RETURNING *`, [productId, JSON.stringify(value.optionValues)]);
            return result.rows[0];
        }
        catch (error) {
            return this.handlePgError(error);
        }
    }
    async createSku(productId, body) {
        const value = dto_1.createSkuSchema.parse(body);
        const result = await this.pool.query(`SELECT v.id FROM variants v JOIN products p ON p.id=v.product_id
       WHERE v.id=$1 AND p.id=$2`, [value.variantId, productId]);
        if (!result.rowCount)
            throw new common_1.BadRequestException('Variant does not belong to this product');
        try {
            const inserted = await this.pool.query(`INSERT INTO skus (variant_id, sku_code, price, stock_quantity, is_active)
         VALUES ($1,$2,$3,$4,$5) RETURNING *`, [value.variantId, value.skuCode, value.price, value.stockQuantity ?? 0, value.isActive ?? true]);
            return inserted.rows[0];
        }
        catch (error) {
            return this.handlePgError(error);
        }
    }
    async updateSku(id, body) {
        const value = dto_1.updateSkuSchema.parse(body);
        const fields = [];
        const params = [];
        for (const [key, column] of [
            ['price', 'price'], ['stockQuantity', 'stock_quantity'], ['isActive', 'is_active'],
        ]) {
            if (value[key] !== undefined) {
                params.push(value[key]);
                fields.push(`${column} = $${params.length}`);
            }
        }
        fields.push('updated_at = CURRENT_TIMESTAMP');
        params.push(id);
        try {
            const result = await this.pool.query(`UPDATE skus SET ${fields.join(', ')} WHERE id=$${params.length} RETURNING *`, params);
            if (!result.rowCount)
                throw new common_1.NotFoundException('SKU not found');
            return result.rows[0];
        }
        catch (error) {
            return this.handlePgError(error);
        }
    }
};
exports.CatalogService = CatalogService;
exports.CatalogService = CatalogService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(database_module_1.DATABASE_POOL)),
    __metadata("design:paramtypes", [pg_1.Pool])
], CatalogService);
//# sourceMappingURL=catalog.service.js.map