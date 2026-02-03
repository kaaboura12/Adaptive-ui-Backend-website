import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { CryptoUtil } from '../common/utils/crypto.util';

@Injectable()
export class ApiKeysService {
  constructor(private readonly prisma: PrismaService) {}

  async createApiKey(applicationId: string, userId: string) {
    const application = await this.prisma.application.findUnique({
      where: { id: applicationId },
      select: { userId: true },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.userId !== userId) {
      throw new ForbiddenException('You do not have permission to create API keys for this application');
    }

    const plainApiKey = CryptoUtil.generateApiKey();
    const hashedKey = CryptoUtil.hashApiKey(plainApiKey);

    const apiKey = await this.prisma.apiKey.create({
      data: {
        applicationId,
        keyHash: hashedKey,
        status: 'active',
      },
      select: {
        id: true,
        status: true,
        createdAt: true,
        lastUsedAt: true,
        revokedAt: true,
      },
    });

    return {
      ...apiKey,
      key: plainApiKey,
    };
  }

  async revokeApiKey(apiKeyId: string, userId: string) {
    const apiKey = await this.prisma.apiKey.findUnique({
      where: { id: apiKeyId },
      include: {
        application: {
          select: { userId: true },
        },
      },
    });

    if (!apiKey) {
      throw new NotFoundException('API key not found');
    }

    if (apiKey.application.userId !== userId) {
      throw new ForbiddenException('You do not have permission to revoke this API key');
    }

    return this.prisma.apiKey.update({
      where: { id: apiKeyId },
      data: {
        status: 'revoked',
        revokedAt: new Date(),
      },
      select: {
        id: true,
        status: true,
        createdAt: true,
        lastUsedAt: true,
        revokedAt: true,
      },
    });
  }

  async validateApiKey(plainKey: string): Promise<{ applicationId: string; apiKeyId: string } | null> {
    const hashedKey = CryptoUtil.hashApiKey(plainKey);

    const apiKey = await this.prisma.apiKey.findUnique({
      where: { keyHash: hashedKey },
      select: {
        id: true,
        applicationId: true,
        status: true,
        revokedAt: true,
      },
    });

    if (!apiKey || apiKey.status !== 'active' || apiKey.revokedAt) {
      return null;
    }

    await this.prisma.apiKey.update({
      where: { id: apiKey.id },
      data: { lastUsedAt: new Date() },
    });

    return {
      applicationId: apiKey.applicationId,
      apiKeyId: apiKey.id,
    };
  }

  async getApiKeysByApplication(applicationId: string, userId: string) {
    const application = await this.prisma.application.findUnique({
      where: { id: applicationId },
      select: { userId: true },
    });

    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.userId !== userId) {
      throw new ForbiddenException('You do not have permission to view API keys for this application');
    }

    return this.prisma.apiKey.findMany({
      where: { applicationId },
      select: {
        id: true,
        status: true,
        createdAt: true,
        lastUsedAt: true,
        revokedAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
