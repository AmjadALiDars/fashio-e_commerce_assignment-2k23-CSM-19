import { z } from 'zod';

export const createCategorySchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(120),
  parentId: z.coerce.number().int().positive().nullable().optional(),
  isActive: z.boolean().optional(),
});

export const updateCategorySchema = createCategorySchema.partial();

export const createProductSchema = z.object({
  categoryId: z.coerce.number().int().positive(),
  name: z.string().trim().min(2).max(255),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(255),
  description: z.string().trim().max(5000).nullable().optional(),
  status: z.enum(['draft', 'active', 'inactive']).optional(),
  specifications: z.record(z.string(), z.unknown()).optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const variantSchema = z.object({
  optionValues: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])),
});

export const createSkuSchema = z.object({
  skuCode: z.string().trim().min(2).max(100),
  variantId: z.coerce.number().int().positive(),
  price: z.coerce.number().nonnegative(),
  stockQuantity: z.coerce.number().int().nonnegative().optional(),
  isActive: z.boolean().optional(),
});

export const updateSkuSchema = z.object({
  price: z.coerce.number().nonnegative().optional(),
  stockQuantity: z.coerce.number().int().nonnegative().optional(),
  isActive: z.boolean().optional(),
}).refine((value) => Object.keys(value).length > 0, 'At least one update field is required');
