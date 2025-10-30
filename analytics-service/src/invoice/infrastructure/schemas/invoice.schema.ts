import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ _id: false })
class InvoiceDetailSchema {
  @Prop({ required: true })
  invoice_id: number;

  @Prop({ required: true })
  product_id: number;

  @Prop({ required: true })
  quantity: number;

  @Prop({ required: true })
  unit_price: number;

  @Prop({ required: true })
  subtotal: number;

  @Prop()
  id?: number;
}

@Schema()
export class InvoiceDocument extends Document {
  @Prop({ required: true })
  client_id: number;

  @Prop({ required: true })
  consecutive_id: number;

  @Prop({ required: true, unique: true })
  invoice_number: string;

  @Prop({ required: true })
  issue_date: Date;

  @Prop({ required: true })
  total: number;

  @Prop({ type: [InvoiceDetailSchema], required: true })
  details: InvoiceDetailSchema[];
}

export const InvoiceSchema = SchemaFactory.createForClass(InvoiceDocument);