import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { AuthUser } from '../common/auth/auth-user.interface';

type RequestWithUser = {
  user?: AuthUser;
};

export const CurrentEmployeeId = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const req = ctx.switchToHttp().getRequest<RequestWithUser>();
    return req.user?.employeeId ?? undefined;
  },
);
