import { BadRequestException, ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Pool, QueryResult } from 'pg';
import { DATABASE_POOL } from '../database/database.module';
import { createCategorySchema, createProductSchema, createSkuSchema, updateCategorySchema, updateProductSchema, updateSkuSchema, variantSchema } from './dto';

@Injectable()
export class CatalogService {
  constructor(@Inject(DATABASE_POOL) private readonly pool: Pool) {}

  private handlePgError(error: any): never {
    if (error.code === '23505') throw new ConflictException('Duplicate or conflicting resource');
    if (error.code === '23503') throw new BadRequestException('Referenced resource does not exist');
    if (error.code === '23514') throw new BadRequestException('A database constraint was violated');
    if (error.message?.includes('Circular category hierarchy') || error.message?.includes('own parent')) {
      throw new BadRequestException(error.message);
    }
    throw error;
  }

  async createCategory(body: unknown) {
    const value = createCategorySchema.parse(body);
    try {
      const result = await this.pool.query(
        `INSERT INTO categories (name, slug, parent_id, is_active)
         VALUES ($1,$2,$3,$4) RETURNING *`,
        [value.name, value.slug, value.parentId ?? null, value.isActive ?? true],
      );
      return result.rows[0];
    } catch (error) { return this.handlePgError(error); }
  }

  async updateCategory(id: number, body: unknown) {
    const value = updateCategorySchema.parse(body);
    const fields: string[] = [];
    const params: unknown[] = [];
    for (const [key, column] of [
      ['name', 'name'], ['slug', 'slug'], ['parentId', 'parent_id'], ['isActive', 'is_active'],
    ] as const) {
      if (value[key] !== undefined) {
        params.push(value[key]);
        fields.push(`${column} = $${params.length}`);
      }
    }
    if (!fields.length) throw new BadRequestException('At least one update field is required');
    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    params.push(id);
    try {
      const result = await this.pool.query(
        `UPDATE categories SET ${fields.join(', ')} WHERE id = $${params.length} RETURNING *`,
        params,
      );
      if (!result.rowCount) throw new NotFoundException('Category not found');
      return result.rows[0];
    } catch (error) { return this.handlePgError(error); }
  }

  async listCategories() {
    const result = await this.pool.query(
      `SELECT id, parent_id AS "parentId", name, slug, is_active AS "isActive", created_at, updated_at
       FROM categories ORDER BY parent_id NULLS FIRST, name`,
    );
    const byId = new Map(result.rows.map((row) => [row.id, { ...row, children: [] as any[] }]));
    const roots: any[] = [];
    for (const row of byId.values()) {
      if (row.parentId == null) roots.push(row);
      else byId.get(row.parentId)?.children.push(row);
    }
    return roots;
  }

  async createProduct(body: unknown) {
    const value = createProductSchema.parse(body);
    const category = await this.pool.query('SELECT id, is_active FROM categories WHERE id=$1', [value.categoryId]);
    if (!category.rowCount) throw new NotFoundException('Category not found');
    if (!category.rows[0].is_active) throw new BadRequestException('Cannot assign a product to an inactive category');
    if (value.status === 'active') {
      throw new BadRequestException('An active product requires at least one active SKU; create the SKU after creating the draft');
    }
    try {
      const result = await this.pool.query(
        `INSERT INTO products (category_id, name, slug, description, status, specifications)
         VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
        [value.categoryId, value.name, value.slug, value.description ?? null,
         value.status ?? 'draft', JSON.stringify(value.specifications ?? {})],
      );
      return result.rows[0];
    } catch (error) { return this.handlePgError(error); }
  }

  async updateProduct(id: number, body: unknown) {
    const value = updateProductSchema.parse(body);
    if (value.categoryId !== undefined) {
      const category = await this.pool.query('SELECT is_active FROM categories WHERE id=$1', [value.categoryId]);
      if (!category.rowCount) throw new NotFoundException('Category not found');
      if (!category.rows[0].is_active) throw new BadRequestException('Cannot assign a product to an inactive category');
    }
    if (value.status === 'active') {
      const sku = await this.pool.query(
        `SELECT 1 FROM skus s JOIN variants v ON v.id=s.variant_id
         WHERE v.product_id=$1 AND s.is_active=true AND s.stock_quantity>0 LIMIT 1`,
        [id],
      );
      if (!sku.rowCount) throw new BadRequestException('An active product requires at least one active, in-stock SKU');
    }
    const fields: string[] = [];
    const params: unknown[] = [];
    for (const [key, column] of [
      ['categoryId', 'category_id'], ['name', 'name'], ['slug', 'slug'],
      ['description', 'description'], ['status', 'status'], ['specifications', 'specifications'],
    ] as const) {
      if (value[key] !== undefined) {
        params.push(key === 'specifications' ? JSON.stringify(value[key]) : value[key]);
        fields.push(`${column} = $${params.length}`);
      }
    }
    if (!fields.length) throw new BadRequestException('At least one update field is required');
    fields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);
    try {
      const result = await this.pool.query(
        `UPDATE products SET ${fields.join(', ')} WHERE id = $${params.length} RETURNING *`,
        params,
      );
      if (!result.rowCount) throw new NotFoundException('Product not found');
      return result.rows[0];
    } catch (error) { return this.handlePgError(error); }
  }

  async listProducts() {
    const result = await this.pool.query(
      `SELECT p.*, c.name AS category_name
       FROM products p JOIN categories c ON c.id=p.category_id
       ORDER BY p.id DESC`,
    );
    return result.rows;
  }

  async createVariant(productId: number, body: unknown) {
    const value = variantSchema.parse(body);
    const product = await this.pool.query('SELECT id FROM products WHERE id=$1', [productId]);
    if (!product.rowCount) throw new NotFoundException('Product not found');
    try {
      const result = await this.pool.query(
        `INSERT INTO variants (product_id, option_values) VALUES ($1,$2)
         ON CONFLICT (product_id, (md5(option_values::text))) DO UPDATE SET option_values=EXCLUDED.option_values
         RETURNING *`,
        [productId, JSON.stringify(value.optionValues)],
      );
      return result.rows[0];
    } catch (error) { return this.handlePgError(error); }
  }

  async createSku(productId: number, body: unknown) {
    const value = createSkuSchema.parse(body);
    const result = await this.pool.query(
      `SELECT v.id FROM variants v JOIN products p ON p.id=v.product_id
       WHERE v.id=$1 AND p.id=$2`,
      [value.variantId, productId],
    );
    if (!result.rowCount) throw new BadRequestException('Variant does not belong to this product');
    try {
      const inserted = await this.pool.query(
        `INSERT INTO skus (variant_id, sku_code, price, stock_quantity, is_active)
         VALUES ($1,$2,$3,$4,$5) RETURNING *`,
        [value.variantId, value.skuCode, value.price, value.stockQuantity ?? 0, value.isActive ?? true],
      );
      return inserted.rows[0];
    } catch (error) { return this.handlePgError(error); }
  }

  async updateSku(id: number, body: unknown) {
    const value = updateSkuSchema.parse(body);
    const fields: string[] = [];
    const params: unknown[] = [];
    for (const [key, column] of [
      ['price', 'price'], ['stockQuantity', 'stock_quantity'], ['isActive', 'is_active'],
    ] as const) {
      if (value[key] !== undefined) {
        params.push(value[key]);
        fields.push(`${column} = $${params.length}`);
      }
    }
    fields.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id);
    try {
      const result = await this.pool.query(
        `UPDATE skus SET ${fields.join(', ')} WHERE id=$${params.length} RETURNING *`,
        params,
      );
      if (!result.rowCount) throw new NotFoundException('SKU not found');
      return result.rows[0];
    } catch (error) { return this.handlePgError(error); }
  }
}
