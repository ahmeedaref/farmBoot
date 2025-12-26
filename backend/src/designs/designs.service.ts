import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Design, DesignDocument } from './schemas/design.schema';
import { CreateDesignDto } from './dto/create-design.dto';
import { UpdateDesignDto } from './dto/update-design.dto';

@Injectable()
export class DesignsService {
  constructor(@InjectModel(Design.name) private designModel: Model<DesignDocument>) {}

  async create(userId: string, createDesignDto: CreateDesignDto): Promise<DesignDocument> {
    const design = new this.designModel({
      ...createDesignDto,
      userId,
      width: createDesignDto.width || 1000,
      height: createDesignDto.height || 1000,
    });
    return design.save();
  }

  async findAll(userId: string): Promise<DesignDocument[]> {
    return this.designModel.find({ userId }).exec();
  }

  async findOne(id: string, userId: string): Promise<DesignDocument> {
    const design = await this.designModel.findById(id).exec();
    if (!design) {
      throw new NotFoundException('Design not found');
    }
    if (design.userId.toString() !== userId) {
      throw new ForbiddenException('You do not have access to this design');
    }
    return design;
  }

  async update(id: string, userId: string, updateDesignDto: UpdateDesignDto): Promise<DesignDocument> {
    const design = await this.findOne(id, userId);
    Object.assign(design, updateDesignDto);
    return design.save();
  }

  async remove(id: string, userId: string): Promise<void> {
    const design = await this.findOne(id, userId);
    await this.designModel.deleteOne({ _id: design._id }).exec();
  }
}

