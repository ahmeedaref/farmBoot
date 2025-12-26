import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Plant, PlantDocument } from './schemas/plant.schema';
import { CreatePlantDto } from './dto/create-plant.dto';
import { UpdatePlantDto } from './dto/update-plant.dto';
import { DesignsService } from '../designs/designs.service';

@Injectable()
export class PlantsService {
  constructor(
    @InjectModel(Plant.name) private plantModel: Model<PlantDocument>,
    private designsService: DesignsService,
  ) {}

  async create(designId: string, userId: string, createPlantDto: CreatePlantDto): Promise<PlantDocument> {
    // Verify user owns the design
    await this.designsService.findOne(designId, userId);

    const plant = new this.plantModel({
      ...createPlantDto,
      designId,
      rotation: createPlantDto.rotation || 0,
      spacing: createPlantDto.spacing || 100,
      metadata: createPlantDto.metadata || {},
    });
    return plant.save();
  }

  async findAll(designId: string, userId: string): Promise<PlantDocument[]> {
    // Verify user owns the design
    await this.designsService.findOne(designId, userId);
    return this.plantModel.find({ designId }).exec();
  }

  async findOne(id: string, userId: string): Promise<PlantDocument> {
    const plant = await this.plantModel.findById(id).populate('designId').exec();
    if (!plant) {
      throw new NotFoundException('Plant not found');
    }
    // Verify user owns the design
    const design = await this.designsService.findOne(plant.designId.toString(), userId);
    return plant;
  }

  async update(id: string, userId: string, updatePlantDto: UpdatePlantDto): Promise<PlantDocument> {
    const plant = await this.findOne(id, userId);
    Object.assign(plant, updatePlantDto);
    return plant.save();
  }

  async remove(id: string, userId: string): Promise<void> {
    const plant = await this.findOne(id, userId);
    await this.plantModel.deleteOne({ _id: plant._id }).exec();
  }
}

