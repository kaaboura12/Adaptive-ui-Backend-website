import { Injectable, NotFoundException, ForbiddenException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { ApiKeysService } from '../api-keys/api-keys.service';
import { CreateApplicationDto } from './dto/create-application.dto';
import { UpdateApplicationDto } from './dto/update-application.dto';

@Injectable()
export class ApplicationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly apiKeysService: ApiKeysService,
  ) {}

  async create(createApplicationDto: CreateApplicationDto, userId: string) {
    const { name, description, environment = 'prod' } = createApplicationDto;

    const existingApp = await this.prisma.application.findFirst({
      where: {
        userId,
        name,
      },
    });

    if (existingApp) {
      throw new ConflictException('Application with this name already exists');
    }

    const application = await this.prisma.application.create({
      data: {
        name,
        description,
        environment,
        userId,
      },
      include: {
        apiKeys: {
          select: {
            id: true,
            status: true,
            createdAt: true,
            lastUsedAt: true,
            revokedAt: true,
          },
        },
      },
    });

    const apiKey = await this.apiKeysService.createApiKey(application.id, userId);

    return {
      ...application,
      apiKeys: [apiKey],
    };
  }

  async findAll(userId: string) {
    return this.prisma.application.findMany({
      where: { userId },
      include: {
        apiKeys: {
          where: {
            status: 'active',
            revokedAt: null,
          },
          select: {
            id: true,
            status: true,
            createdAt: true,
            lastUsedAt: true,
          },
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, userId: string) {
    const application = await this.prisma.application.findUnique({
      where: { id },
      include: {
        apiKeys: {
          select: {
            id: true,
            status: true,
            createdAt: true,
            lastUsedAt: true,
            revokedAt: true,
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.userId !== userId) {
      throw new ForbiddenException('You do not have permission to access this application');
    }

    return application;
  }

  async update(id: string, updateApplicationDto: UpdateApplicationDto, userId: string) {
    const application = await this.prisma.application.findUnique({
      where: { id },
      select: { userId: true, name: true },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.userId !== userId) {
      throw new ForbiddenException('You do not have permission to update this application');
    }

    if (updateApplicationDto.name && updateApplicationDto.name !== application.name) {
      const existingApp = await this.prisma.application.findFirst({
        where: {
          userId,
          name: updateApplicationDto.name,
          id: { not: id },
        },
      });

      if (existingApp) {
        throw new ConflictException('Application with this name already exists');
      }
    }

    return this.prisma.application.update({
      where: { id },
      data: updateApplicationDto,
      include: {
        apiKeys: {
          select: {
            id: true,
            status: true,
            createdAt: true,
            lastUsedAt: true,
            revokedAt: true,
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });
  }

  async remove(id: string, userId: string) {
    const application = await this.prisma.application.findUnique({
      where: { id },
      select: { userId: true },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.userId !== userId) {
      throw new ForbiddenException('You do not have permission to delete this application');
    }

    return this.prisma.application.delete({
      where: { id },
    });
  }

  async getStats(userId: string) {
    const [totalApps, activeApiKeys, totalApiKeys] = await Promise.all([
      this.prisma.application.count({
        where: { userId },
      }),
      this.prisma.apiKey.count({
        where: {
          application: { userId },
          status: 'active',
          revokedAt: null,
        },
      }),
      this.prisma.apiKey.count({
        where: {
          application: { userId },
        },
      }),
    ]);

    return {
      totalApplications: totalApps,
      activeApiKeys,
      totalApiKeys,
    };
  }
}
