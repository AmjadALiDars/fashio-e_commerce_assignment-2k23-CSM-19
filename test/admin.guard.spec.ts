import { ExecutionContext, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { AdminGuard } from '../src/auth/admin.guard';

function contextWithAuth(header?: string): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ headers: header ? { authorization: header } : {} }),
    }),
  } as ExecutionContext;
}

describe('AdminGuard', () => {
  const guard = new AdminGuard();

  it('rejects unauthenticated access', () => {
    expect(() => guard.canActivate(contextWithAuth())).toThrow(UnauthorizedException);
  });

  it('rejects a valid customer token', () => {
    process.env.JWT_SECRET = 'test-secret';
    const token = jwt.sign({ sub: 1, role: 'customer' }, 'test-secret');
    expect(() => guard.canActivate(contextWithAuth(`Bearer ${token}`))).toThrow(ForbiddenException);
  });

  it('allows a signed administrator token', () => {
    process.env.JWT_SECRET = 'test-secret';
    const token = jwt.sign({ sub: 1, role: 'admin' }, 'test-secret');
    expect(guard.canActivate(contextWithAuth(`Bearer ${token}`))).toBe(true);
  });
});
