import { IsString, IsOptional, IsEnum, MinLength, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateApplicationDto {
  @ApiProperty({
    example: 'My Awesome App',
    description: 'Application name',
    minLength: 3,
    maxLength: 100,
  })
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  name: string;

  @ApiPropertyOptional({
    example: 'This is my application description',
    description: 'Application description',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    example: 'prod',
    description: 'Application environment',
    enum: ['dev', 'staging', 'prod'],
    default: 'prod',
  })
  @IsEnum(['dev', 'staging', 'prod'])
  @IsOptional()
  environment?: string;
}
