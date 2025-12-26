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
import { DesignsService } from './designs.service';
import { CreateDesignDto } from './dto/create-design.dto';
import { UpdateDesignDto } from './dto/update-design.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('designs')
@Controller('designs')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class DesignsController {
  constructor(private readonly designsService: DesignsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new design' })
  @ApiResponse({ status: 201, description: 'Design created successfully' })
  create(@Body() createDesignDto: CreateDesignDto, @Request() req) {
    return this.designsService.create(req.user.userId, createDesignDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all designs for the current user' })
  @ApiResponse({ status: 200, description: 'List of designs' })
  findAll(@Request() req) {
    return this.designsService.findAll(req.user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a design by ID' })
  @ApiResponse({ status: 200, description: 'Design found' })
  @ApiResponse({ status: 404, description: 'Design not found' })
  findOne(@Param('id') id: string, @Request() req) {
    return this.designsService.findOne(id, req.user.userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a design' })
  @ApiResponse({ status: 200, description: 'Design updated successfully' })
  update(@Param('id') id: string, @Body() updateDesignDto: UpdateDesignDto, @Request() req) {
    return this.designsService.update(id, req.user.userId, updateDesignDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a design' })
  @ApiResponse({ status: 200, description: 'Design deleted successfully' })
  remove(@Param('id') id: string, @Request() req) {
    return this.designsService.remove(id, req.user.userId);
  }
}

