import { IsString, IsNumber, IsOptional, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePlantDto {
  @ApiProperty({ example: 'tomato', required: false })
  @IsOptional()
  @IsString()
  type?: string;

  @ApiProperty({ example: 'Tomato Plant', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: 150, required: false })
  @IsOptional()
  @IsNumber()
  x?: number;

  @ApiProperty({ example: 150, required: false })
  @IsOptional()
  @IsNumber()
  y?: number;

  @ApiProperty({ example: 45, required: false })
  @IsOptional()
  @IsNumber()
  rotation?: number;

  @ApiProperty({ example: 120, required: false })
  @IsOptional()
  @IsNumber()
  spacing?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}

