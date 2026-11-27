import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { CatalogService } from './catalog.service';

@Controller('api/v1/admin')
@UseGuards(AdminGuard)
export class AdminController {
  constructor(private readonly catalog: CatalogService) {}

  @Post('categories')
  async createCategory(@Body() body: unknown) {
    return { success: true, message: 'Category created successfully', data: await this.catalog.createCategory(body) };
  }

  @Patch('categories/:id')
  async updateCategory(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return { success: true, message: 'Category updated successfully', data: await this.catalog.updateCategory(id, body) };
  }

  @Get('categories')
  async listCategories() {
    return { success: true, message: 'Categories retrieved successfully', data: await this.catalog.listCategories() };
  }

  @Post('products')
  async createProduct(@Body() body: unknown) {
    return { success: true, message: 'Product created successfully', data: await this.catalog.createProduct(body) };
  }

  @Patch('products/:id')
  async updateProduct(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return { success: true, message: 'Product updated successfully', data: await this.catalog.updateProduct(id, body) };
  }

  @Get('products')
  async listProducts() {
    return { success: true, message: 'Products retrieved successfully', data: await this.catalog.listProducts() };
  }

  @Post('products/:id/variants')
  async createVariant(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return { success: true, message: 'Variant created successfully', data: await this.catalog.createVariant(id, body) };
  }

  @Post('products/:id/skus')
  async createSku(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return { success: true, message: 'SKU created successfully', data: await this.catalog.createSku(id, body) };
  }

  @Patch('skus/:id')
  async updateSku(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    return { success: true, message: 'SKU updated successfully', data: await this.catalog.updateSku(id, body) };
  }
}
