import { ApiProperty } from '@nestjs/swagger';

export class ApiKeyResponseDto {
  @ApiProperty({ 
    example: '507f1f77bcf86cd799439011',
    description: 'API Key unique identifier',
  })
  id: string;

  @ApiProperty({ 
    example: 'ak_live_1234567890abcdef1234567890abcdef',
    description: 'The actual API key (only shown once during creation)',
  })
  key?: string;

  @ApiProperty({ 
    example: 'active',
    description: 'API Key status',
    enum: ['active', 'revoked'],
  })
  status: string;

  @ApiProperty({ 
    example: '2026-02-03T20:00:00.000Z',
    description: 'Creation timestamp',
  })
  createdAt: Date;

  @ApiProperty({ 
    example: '2026-02-03T20:00:00.000Z',
    description: 'Last time the API key was used',
    nullable: true,
  })
  lastUsedAt: Date | null;

  @ApiProperty({ 
    example: '2026-02-03T20:00:00.000Z',
    description: 'Revocation timestamp',
    nullable: true,
  })
  revokedAt: Date | null;
}
