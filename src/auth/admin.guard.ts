import { CanActivate, ExecutionContext, Injectable, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const header = request.headers.authorization as string | undefined;
    if (!header?.startsWith('Bearer ')) throw new UnauthorizedException('Authentication required');

    try {
      if (!process.env.JWT_SECRET) throw new UnauthorizedException('Server authentication configuration is missing');
      const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET) as unknown as {
        sub: number;
        role: 'customer' | 'admin';
      };
      if (payload.role !== 'admin') throw new ForbiddenException('Administrator role required');
      request.user = payload;
      return true;
    } catch (error) {
      if (error instanceof ForbiddenException) throw error;
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
