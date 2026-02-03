import { ApiProperty } from '@nestjs/swagger';

class ApiKeyDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  id: string;

  @ApiProperty({ example: 'ak_live_1234567890abcdef1234567890abcdef' })
  key: string;

  @ApiProperty({ example: 'active' })
  status: string;

  @ApiProperty({ example: '2026-02-03T20:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-03T20:00:00.000Z', nullable: true })
  lastUsedAt: Date | null;
}

export class ApplicationResponseDto {
  @ApiProperty({ example: '507f1f77bcf86cd799439011' })
  id: string;

  @ApiProperty({ example: 'My Awesome App' })
  name: string;

  @ApiProperty({ example: 'This is my application', nullable: true })
  description: string | null;

  @ApiProperty({ example: 'prod' })
  environment: string;

  @ApiProperty({ type: [ApiKeyDto] })
  apiKeys: ApiKeyDto[];

  @ApiProperty({ example: '2026-02-03T20:00:00.000Z' })
  createdAt: Date;

  @ApiProperty({ example: '2026-02-03T20:00:00.000Z' })
  updatedAt: Date;
}
