"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dto_1 = require("../src/admin/dto");
describe('catalog validation', () => {
    it('accepts a valid category', () => {
        expect(dto_1.createCategorySchema.parse({
            name: 'Running Shoes',
            slug: 'running-shoes',
            parentId: null,
        }).slug).toBe('running-shoes');
    });
    it('rejects duplicate-style invalid slugs', () => {
        expect(() => dto_1.createCategorySchema.parse({ name: 'Shoes', slug: 'Shoes!!' })).toThrow();
    });
    it('rejects missing product fields', () => {
        expect(() => dto_1.createProductSchema.parse({ name: 'Shoes' })).toThrow();
    });
    it('rejects negative stock and negative prices', () => {
        expect(() => dto_1.createSkuSchema.parse({
            skuCode: 'SHOE-40',
            variantId: 1,
            price: -1,
            stockQuantity: -2,
        })).toThrow();
    });
    it('rejects an empty SKU update', () => {
        expect(() => dto_1.updateSkuSchema.parse({})).toThrow();
    });
});
//# sourceMappingURL=dto.spec.js.map