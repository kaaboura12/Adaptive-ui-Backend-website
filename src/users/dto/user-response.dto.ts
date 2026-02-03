import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ 
    example: '507f1f77bcf86cd799439011',
    description: 'User unique identifier',
  })
  id: string;

  @ApiProperty({ 
    example: 'user@example.com',
    description: 'User email address',
  })
  email: string;

  @ApiProperty({ 
    example: 'John Doe',
    description: 'User full name',
    nullable: true,
  })
  name: string | null;
}
