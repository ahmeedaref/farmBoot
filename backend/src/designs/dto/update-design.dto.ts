import { IsString, IsNumber, IsOptional, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateDesignDto {
  @ApiProperty({ example: 'My Updated Garden Design', required: false })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({ example: 1200, required: false })
  @IsOptional()
  @IsNumber()
  @Min(100)
  width?: number;

  @ApiProperty({ example: 1200, required: false })
  @IsOptional()
  @IsNumber()
  @Min(100)
  height?: number;
}

