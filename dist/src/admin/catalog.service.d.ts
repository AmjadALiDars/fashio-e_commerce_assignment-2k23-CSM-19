import { Pool } from 'pg';
export declare class CatalogService {
    private readonly pool;
    constructor(pool: Pool);
    private handlePgError;
    createCategory(body: unknown): Promise<any>;
    updateCategory(id: number, body: unknown): Promise<any>;
    listCategories(): Promise<any[]>;
    createProduct(body: unknown): Promise<any>;
    updateProduct(id: number, body: unknown): Promise<any>;
    listProducts(): Promise<any[]>;
    createVariant(productId: number, body: unknown): Promise<any>;
    createSku(productId: number, body: unknown): Promise<any>;
    updateSku(id: number, body: unknown): Promise<any>;
}
