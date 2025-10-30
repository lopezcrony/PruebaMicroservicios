import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
class InvoiceDetailSchema {
  @Prop({ required: true })
  product: string;

  @Prop({ required: true })
  quantity: number;

  @Prop({ required: true })
  unit_price: number;

  @Prop({ required: true })
  subtotal: number;
}

@Schema()
export class InvoiceDocument extends Document {
  @Prop({ required: true })
  invoice_id: number;

  @Prop({ required: true })
  invoice_number: string;

  @Prop({ required: true })
  client: string;

  @Prop({ required: true })
  total: number;

  @Prop({ required: true })
  issue_date: Date;

  @Prop({ type: [InvoiceDetailSchema], required: true })
  details: InvoiceDetailSchema[];
}

export const InvoiceSchema = SchemaFactory.createForClass(InvoiceDocument);