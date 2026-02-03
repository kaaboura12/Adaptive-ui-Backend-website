import { 
  Controller, 
  Get, 
  Post, 
  Param, 
  Delete,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { 
  ApiTags, 
  ApiOperation, 
  ApiResponse, 
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { ApiKeysService } from './api-keys.service';
import { ApiKeyResponseDto } from './dto/api-key-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser, type CurrentUserData } from '../auth/decorators/current-user.decorator';

@ApiTags('API Keys')
@ApiBearerAuth('JWT-auth')
@Controller('api-keys')
@UseGuards(JwtAuthGuard)
export class ApiKeysController {
  constructor(private readonly apiKeysService: ApiKeysService) {}

  @Post('application/:applicationId')
  @ApiOperation({ 
    summary: 'Generate a new API key',
    description: 'Generate a new API key for an application. The plain key is only shown once during creation.',
  })
  @ApiParam({ name: 'applicationId', description: 'Application ID' })
  @ApiResponse({ 
    status: 201, 
    description: 'API key generated successfully',
    type: ApiKeyResponseDto,
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - You do not have permission to create API keys for this application',
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Not found - Application does not exist',
  })
  create(
    @Param('applicationId') applicationId: string,
    @CurrentUser() user: CurrentUserData,
  ) {
    return this.apiKeysService.createApiKey(applicationId, user.id);
  }

  @Get('application/:applicationId')
  @ApiOperation({ 
    summary: 'Get all API keys for an application',
    description: 'Retrieve all API keys (active and revoked) for a specific application',
  })
  @ApiParam({ name: 'applicationId', description: 'Application ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'API keys retrieved successfully',
    type: [ApiKeyResponseDto],
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - You do not have permission to view API keys for this application',
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Not found - Application does not exist',
  })
  findByApplication(
    @Param('applicationId') applicationId: string,
    @CurrentUser() user: CurrentUserData,
  ) {
    return this.apiKeysService.getApiKeysByApplication(applicationId, user.id);
  }

  @Delete(':id/revoke')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ 
    summary: 'Revoke an API key',
    description: 'Permanently revoke an API key. This action cannot be undone.',
  })
  @ApiParam({ name: 'id', description: 'API Key ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'API key revoked successfully',
    type: ApiKeyResponseDto,
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - You do not have permission to revoke this API key',
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Not found - API key does not exist',
  })
  revoke(
    @Param('id') id: string,
    @CurrentUser() user: CurrentUserData,
  ) {
    return this.apiKeysService.revokeApiKey(id, user.id);
  }
}
