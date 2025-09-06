import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}
  async getAllProducts() {
    try {
      return await this.prisma.products.findMany();
    } catch (error) {
      throw error;
    }
  }
  async getProductById(id: string) {
    try {
      return await this.prisma.products.findUnique({
        where: { productId: parseInt(id) },
        include: {
          productvariant: true,
        },
      });
    } catch (error) {
      throw error;
    }
  }
}
