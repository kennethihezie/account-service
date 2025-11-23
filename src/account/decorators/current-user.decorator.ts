import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { IJwtLoginPayload } from 'src/common/interfaces/login-jwt.interface';


export const GetCurrentUser = createParamDecorator((_, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();
  return request.user as IJwtLoginPayload;
});