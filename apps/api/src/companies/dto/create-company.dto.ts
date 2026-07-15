import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MinLength } from 'class-validator';

export class CreateCompanyDto {
  @ApiProperty()
  @IsString()
  organizationId!: string;

  @ApiProperty({ example: 'Acme Client Co.' })
  @IsString()
  @MinLength(2)
  name!: string;

  @ApiProperty({ example: 'acme' })
  @IsString()
  @MinLength(2)
  slug!: string;

  @ApiPropertyOptional({ description: 'User to assign as company owner' })
  @IsOptional()
  @IsString()
  ownerUserId?: string;
}
