import { CatalogService } from './catalog.service';
export declare class AdminController {
    private readonly catalog;
    constructor(catalog: CatalogService);
    createCategory(body: unknown): Promise<{
        success: boolean;
        message: string;
        data: any;
    }>;
    updateCategory(id: number, body: unknown): Promise<{
        success: boolean;
        message: string;
        data: any;
    }>;
    listCategories(): Promise<{
        success: boolean;
        message: string;
        data: any[];
    }>;
    createProduct(body: unknown): Promise<{
        success: boolean;
        message: string;
        data: any;
    }>;
    updateProduct(id: number, body: unknown): Promise<{
        success: boolean;
        message: string;
        data: any;
    }>;
    listProducts(): Promise<{
        success: boolean;
        message: string;
        data: any[];
    }>;
    createVariant(id: number, body: unknown): Promise<{
        success: boolean;
        message: string;
        data: any;
    }>;
    createSku(id: number, body: unknown): Promise<{
        success: boolean;
        message: string;
        data: any;
    }>;
    updateSku(id: number, body: unknown): Promise<{
        success: boolean;
        message: string;
        data: any;
    }>;
}
