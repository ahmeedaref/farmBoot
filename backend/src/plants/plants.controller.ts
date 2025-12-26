import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { PlantsService } from './plants.service';
import { CreatePlantDto } from './dto/create-plant.dto';
import { UpdatePlantDto } from './dto/update-plant.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('plants')
@Controller()
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PlantsController {
  constructor(private readonly plantsService: PlantsService) {}

  @Post('designs/:id/plants')
  @ApiOperation({ summary: 'Create a new plant in a design' })
  @ApiResponse({ status: 201, description: 'Plant created successfully' })
  create(
    @Param('id') designId: string,
    @Body() createPlantDto: CreatePlantDto,
    @Request() req,
  ) {
    return this.plantsService.create(designId, req.user.userId, createPlantDto);
  }

  @Get('designs/:id/plants')
  @ApiOperation({ summary: 'Get all plants in a design' })
  @ApiResponse({ status: 200, description: 'List of plants' })
  findAll(@Param('id') designId: string, @Request() req) {
    return this.plantsService.findAll(designId, req.user.userId);
  }

  @Patch('plants/:id')
  @ApiOperation({ summary: 'Update a plant' })
  @ApiResponse({ status: 200, description: 'Plant updated successfully' })
  update(@Param('id') id: string, @Body() updatePlantDto: UpdatePlantDto, @Request() req) {
    return this.plantsService.update(id, req.user.userId, updatePlantDto);
  }

  @Delete('plants/:id')
  @ApiOperation({ summary: 'Delete a plant' })
  @ApiResponse({ status: 200, description: 'Plant deleted successfully' })
  remove(@Param('id') id: string, @Request() req) {
    return this.plantsService.remove(id, req.user.userId);
  }
}

