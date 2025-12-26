import { IsString, IsNumber, IsOptional, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePlantDto {
  @ApiProperty({ example: 'tomato' })
  @IsString()
  type: string;

  @ApiProperty({ example: 'Tomato Plant' })
  @IsString()
  name: string;

  @ApiProperty({ example: 100 })
  @IsNumber()
  x: number;

  @ApiProperty({ example: 100 })
  @IsNumber()
  y: number;

  @ApiProperty({ example: 0, required: false })
  @IsOptional()
  @IsNumber()
  rotation?: number;

  @ApiProperty({ example: 100, required: false })
  @IsOptional()
  @IsNumber()
  spacing?: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}

