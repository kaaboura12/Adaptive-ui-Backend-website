import { 
  Injectable, 
  CanActivate, 
  ExecutionContext, 
  UnauthorizedException 
} from '@nestjs/common';
import { ApiKeysService } from '../../api-keys/api-keys.service';

@Injectable()
export class ApiKeyAuthGuard implements CanActivate {
  constructor(private readonly apiKeysService: ApiKeysService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKey = this.extractApiKey(request);

    if (!apiKey) {
      throw new UnauthorizedException('API key is missing');
    }

    const validatedKey = await this.apiKeysService.validateApiKey(apiKey);

    if (!validatedKey) {
      throw new UnauthorizedException('Invalid or revoked API key');
    }

    request.application = {
      id: validatedKey.applicationId,
      apiKeyId: validatedKey.apiKeyId,
    };

    return true;
  }

  private extractApiKey(request: any): string | null {
    const authHeader = request.headers['x-api-key'];
    if (authHeader) {
      return authHeader;
    }

    const queryKey = request.query['api_key'];
    if (queryKey) {
      return queryKey;
    }

    return null;
  }
}
