import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CustomerService {
  constructor(private prisma: PrismaService) {}
  async getAllUser() {
    try {
      return await this.prisma.customer.findMany();
    } catch (error) {
      throw error;
    }
  }
  async getUserById(id: string) {
    try {
      return await this.prisma.customer.findUnique({
        where: { customerId: parseInt(id) },
      });
    } catch (error) {
      throw error;
    }
  }
}
