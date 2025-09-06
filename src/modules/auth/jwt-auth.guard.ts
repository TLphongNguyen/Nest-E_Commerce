import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtServiceAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const token = (request as any).token;
    if (!token) {
      throw new UnauthorizedException('no token provided');
    }
    try {
      const pqyload = await this.jwtService.verifyAsync(token, {
        secret: 'mySecretKey',
      });
      (request as any).user = pqyload;
      return true;
    } catch (e) {
      throw new UnauthorizedException('invalid token');
    }
  }
}
