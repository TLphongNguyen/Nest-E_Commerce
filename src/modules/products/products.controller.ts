import { Controller, Get } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Req } from '@nestjs/common';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('/get-all')
  async getAllProducts() {
    return this.productsService.getAllProducts();
  }
  @Get('/get-by-id/:id')
  async getProductById(@Req() request) {
    const { id } = request.params;
    return this.productsService.getProductById(id);
  }
}
