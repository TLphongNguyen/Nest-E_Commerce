import { Controller, Get } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { Req } from '@nestjs/common';

@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}
  @Get('get-all-user')
  async GetAllUser() {
    return this.customerService.getAllUser();
  }
  @Get('get-user-by-id/:id')
  async getUserById(@Req() request) {
    const { id } = request.params;
    return (this.customerService, this.getUserById(id));
  }
}
