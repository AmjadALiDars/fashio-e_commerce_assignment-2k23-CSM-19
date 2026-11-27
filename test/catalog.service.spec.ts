import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { CatalogService } from '../src/admin/catalog.service';

function mockPool(query: (text: string, params?: unknown[]) => Promise<any>) {
  return { query } as any;
}

describe('CatalogService', () => {
  it('rejects active product publication without an in-stock SKU', async () => {
    const pool = mockPool(async (text: string) => {
      if (text.includes('FROM skus')) return { rowCount: 0, rows: [] };
      return { rowCount: 1, rows: [{ id: 1 }] };
    });
    const service = new CatalogService(pool);
    await expect(service.updateProduct(1, { status: 'active' })).rejects.toThrow(BadRequestException);
  });

  it('rejects a SKU variant belonging to a different product', async () => {
    const pool = mockPool(async () => ({ rowCount: 0, rows: [] }));
    const service = new CatalogService(pool);
    await expect(service.createSku(1, {
      skuCode: 'RUN-BLK-40',
      variantId: 99,
      price: 89.99,
      stockQuantity: 5,
    })).rejects.toThrow(BadRequestException);
  });

  it('creates a draft product in an active category', async () => {
    const pool = mockPool(async (text: string) => {
      if (text.includes('FROM categories')) {
        return { rowCount: 1, rows: [{ id: 1, is_active: true }] };
      }
      return { rowCount: 1, rows: [{ id: 10, name: 'Running Shoes', status: 'draft' }] };
    });
    const service = new CatalogService(pool);
    await expect(service.createProduct({
      categoryId: 1,
      name: 'Running Shoes',
      slug: 'running-shoes',
      status: 'draft',
    })).resolves.toMatchObject({ id: 10, status: 'draft' });
  });

  it('rejects assignment to an inactive category', async () => {
    const pool = mockPool(async () => ({ rowCount: 1, rows: [{ id: 1, is_active: false }] }));
    const service = new CatalogService(pool);
    await expect(service.createProduct({
      categoryId: 1,
      name: 'Running Shoes',
      slug: 'running-shoes',
    })).rejects.toThrow(BadRequestException);
  });

  it('maps duplicate database constraints to conflict responses', async () => {
    const pool = mockPool(async () => { throw { code: '23505' }; });
    const service = new CatalogService(pool);
    await expect(service.createCategory({
      name: 'Shoes',
      slug: 'shoes',
    })).rejects.toThrow(ConflictException);
  });

  it('returns not found for a missing category update', async () => {
    const pool = mockPool(async () => ({ rowCount: 0, rows: [] }));
    const service = new CatalogService(pool);
    await expect(service.updateCategory(999, { name: 'Missing' })).rejects.toThrow(NotFoundException);
  });
});
