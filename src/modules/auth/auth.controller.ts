import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { JwtServiceAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  @UseGuards(JwtServiceAuthGuard)
  @Get('profile')
  getProfile(@Req() req) {
    return req.user;
  }
}
