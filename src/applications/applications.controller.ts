import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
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
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';
import { ApplicationResponseDto } from './dto/application-response.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser, type CurrentUserData } from '../auth/decorators/current-user.decorator';

@ApiTags('Applications')
@ApiBearerAuth('JWT-auth')
@Controller('applications')
@UseGuards(JwtAuthGuard)
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post()
  @ApiOperation({ 
    summary: 'Create a new application',
    description: 'Create a new application with automatic API key generation. The API key is only shown once during creation.',
  })
  @ApiResponse({ 
    status: 201, 
    description: 'Application successfully created with API key',
    type: ApplicationResponseDto,
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Bad request - Invalid input data',
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({ 
    status: 409, 
    description: 'Conflict - Application with this name already exists',
  })
  create(
    @Body() createApplicationDto: CreateApplicationDto,
    @CurrentUser() user: CurrentUserData,
  ) {
    return this.applicationsService.create(createApplicationDto, user.id);
  }

  @Get()
  @ApiOperation({ 
    summary: 'Get all user applications',
    description: 'Retrieve all applications owned by the authenticated user',
  })
  @ApiResponse({ 
    status: 200, 
    description: 'List of applications retrieved successfully',
    type: [ApplicationResponseDto],
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  findAll(@CurrentUser() user: CurrentUserData) {
    return this.applicationsService.findAll(user.id);
  }

  @Get('stats')
  @ApiOperation({ 
    summary: 'Get application statistics',
    description: 'Get statistics about applications and API keys for the authenticated user',
  })
  @ApiResponse({ 
    status: 200, 
    description: 'Statistics retrieved successfully',
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  getStats(@CurrentUser() user: CurrentUserData) {
    return this.applicationsService.getStats(user.id);
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Get application by ID',
    description: 'Retrieve a specific application with all its API keys',
  })
  @ApiParam({ name: 'id', description: 'Application ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Application retrieved successfully',
    type: ApplicationResponseDto,
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - You do not have permission to access this application',
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Not found - Application does not exist',
  })
  findOne(
    @Param('id') id: string,
    @CurrentUser() user: CurrentUserData,
  ) {
    return this.applicationsService.findOne(id, user.id);
  }

  @Patch(':id')
  @ApiOperation({ 
    summary: 'Update an application',
    description: 'Update application details (name, description, environment)',
  })
  @ApiParam({ name: 'id', description: 'Application ID' })
  @ApiResponse({ 
    status: 200, 
    description: 'Application updated successfully',
    type: ApplicationResponseDto,
  })
  @ApiResponse({ 
    status: 400, 
    description: 'Bad request - Invalid input data',
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - You do not have permission to update this application',
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Not found - Application does not exist',
  })
  @ApiResponse({ 
    status: 409, 
    description: 'Conflict - Application with this name already exists',
  })
  update(
    @Param('id') id: string,
    @Body() updateApplicationDto: UpdateApplicationDto,
    @CurrentUser() user: CurrentUserData,
  ) {
    return this.applicationsService.update(id, updateApplicationDto, user.id);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ 
    summary: 'Delete an application',
    description: 'Permanently delete an application and all its associated API keys',
  })
  @ApiParam({ name: 'id', description: 'Application ID' })
  @ApiResponse({ 
    status: 204, 
    description: 'Application deleted successfully',
  })
  @ApiResponse({ 
    status: 401, 
    description: 'Unauthorized - Invalid or missing JWT token',
  })
  @ApiResponse({ 
    status: 403, 
    description: 'Forbidden - You do not have permission to delete this application',
  })
  @ApiResponse({ 
    status: 404, 
    description: 'Not found - Application does not exist',
  })
  async remove(
    @Param('id') id: string,
    @CurrentUser() user: CurrentUserData,
  ) {
    await this.applicationsService.remove(id, user.id);
  }
}
