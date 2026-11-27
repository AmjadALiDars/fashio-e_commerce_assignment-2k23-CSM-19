"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSkuSchema = exports.createSkuSchema = exports.variantSchema = exports.updateProductSchema = exports.createProductSchema = exports.updateCategorySchema = exports.createCategorySchema = void 0;
const zod_1 = require("zod");
exports.createCategorySchema = zod_1.z.object({
    name: zod_1.z.string().trim().min(2).max(100),
    slug: zod_1.z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(120),
    parentId: zod_1.z.coerce.number().int().positive().nullable().optional(),
    isActive: zod_1.z.boolean().optional(),
});
exports.updateCategorySchema = exports.createCategorySchema.partial();
exports.createProductSchema = zod_1.z.object({
    categoryId: zod_1.z.coerce.number().int().positive(),
    name: zod_1.z.string().trim().min(2).max(255),
    slug: zod_1.z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(255),
    description: zod_1.z.string().trim().max(5000).nullable().optional(),
    status: zod_1.z.enum(['draft', 'active', 'inactive']).optional(),
    specifications: zod_1.z.record(zod_1.z.string(), zod_1.z.unknown()).optional(),
});
exports.updateProductSchema = exports.createProductSchema.partial();
exports.variantSchema = zod_1.z.object({
    optionValues: zod_1.z.record(zod_1.z.string(), zod_1.z.union([zod_1.z.string(), zod_1.z.number(), zod_1.z.boolean()])),
});
exports.createSkuSchema = zod_1.z.object({
    skuCode: zod_1.z.string().trim().min(2).max(100),
    variantId: zod_1.z.coerce.number().int().positive(),
    price: zod_1.z.coerce.number().nonnegative(),
    stockQuantity: zod_1.z.coerce.number().int().nonnegative().optional(),
    isActive: zod_1.z.boolean().optional(),
});
exports.updateSkuSchema = zod_1.z.object({
    price: zod_1.z.coerce.number().nonnegative().optional(),
    stockQuantity: zod_1.z.coerce.number().int().nonnegative().optional(),
    isActive: zod_1.z.boolean().optional(),
}).refine((value) => Object.keys(value).length > 0, 'At least one update field is required');
//# sourceMappingURL=dto.js.map