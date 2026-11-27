import { createCategorySchema, createProductSchema, createSkuSchema, updateSkuSchema } from '../src/admin/dto';

describe('catalog validation', () => {
  it('accepts a valid category', () => {
    expect(createCategorySchema.parse({
      name: 'Running Shoes',
      slug: 'running-shoes',
      parentId: null,
    }).slug).toBe('running-shoes');
  });

  it('rejects duplicate-style invalid slugs', () => {
    expect(() => createCategorySchema.parse({ name: 'Shoes', slug: 'Shoes!!' })).toThrow();
  });

  it('rejects missing product fields', () => {
    expect(() => createProductSchema.parse({ name: 'Shoes' })).toThrow();
  });

  it('rejects negative stock and negative prices', () => {
    expect(() => createSkuSchema.parse({
      skuCode: 'SHOE-40',
      variantId: 1,
      price: -1,
      stockQuantity: -2,
    })).toThrow();
  });

  it('rejects an empty SKU update', () => {
    expect(() => updateSkuSchema.parse({})).toThrow();
  });
});
