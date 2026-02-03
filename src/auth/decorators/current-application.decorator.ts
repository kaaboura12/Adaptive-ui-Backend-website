import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface CurrentApplicationData {
  id: string;
  apiKeyId: string;
}

export const CurrentApplication = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): CurrentApplicationData => {
    const request = ctx.switchToHttp().getRequest();
    return request.application;
  },
);
