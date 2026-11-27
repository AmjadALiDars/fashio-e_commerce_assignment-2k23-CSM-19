import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { CatalogService } from './catalog.service';

@Module({
  controllers: [AdminController],
  providers: [CatalogService],
})
export class AdminModule {}
