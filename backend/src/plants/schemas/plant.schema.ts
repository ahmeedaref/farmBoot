import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PlantDocument = Plant & Document;

@Schema({ timestamps: true })
export class Plant {
  @Prop({ type: Types.ObjectId, ref: 'Design', required: true })
  designId: Types.ObjectId;

  @Prop({ required: true })
  type: string;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true, default: 0 })
  x: number;

  @Prop({ required: true, default: 0 })
  y: number;

  @Prop({ default: 0 })
  rotation: number;

  @Prop({ default: 100 })
  spacing: number;

  @Prop({ type: Object, default: {} })
  metadata: Record<string, any>;
}

export const PlantSchema = SchemaFactory.createForClass(Plant);

