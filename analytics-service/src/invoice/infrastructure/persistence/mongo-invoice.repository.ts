import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IInvoiceRepository} from '../../domain/repositories/invoice.repository';
import { InvoiceSchema } from './invoice.schema';
import { Invoice, InvoiceDetail } from '../../domain/entities/invoice.entity';

@Injectable()
export class MongoInvoiceRepository implements IInvoiceRepository {
  constructor(
    @InjectModel('Invoice')
    private readonly invoiceModel: Model<InvoiceSchema>
  ) {}

  async exists(invoiceNumber: string): Promise<boolean> {
    const count = await this.invoiceModel.countDocuments({ invoice_number: invoiceNumber }).exec();
    return count > 0;
  }

  async save(invoice: Invoice): Promise<Invoice> {
    
    const exists = await this.exists(invoice.invoice_number);
    if (exists) {
      throw new Error(`La factura con número ${invoice.invoice_number} ya existe en el sistema analítico`);
    }

    const createdInvoice = new this.invoiceModel({
      invoice_number: invoice.invoice_number,
      client_id: invoice.client_id,
      issue_date: invoice.issue_date,
      total: invoice.total,
      details: invoice.details
    });
    const savedInvoice = await createdInvoice.save();
    return this.mapToEntity(savedInvoice);
  }

  async findById(id: string): Promise<Invoice | null> {
    const invoice = await this.invoiceModel.findById(id).exec();
    return invoice ? this.mapToEntity(invoice) : null;
  }

  async findByInvoiceNumber(invoiceNumber: string): Promise<Invoice | null> {
    const invoice = await this.invoiceModel.findOne({ invoice_number: invoiceNumber }).exec();
    return invoice ? this.mapToEntity(invoice) : null;
  }

  async findAll(): Promise<Invoice[]> {
    const invoices = await this.invoiceModel.find().exec();
    return invoices.map(invoice => this.mapToEntity(invoice));
  }

  private mapToEntity(doc: any): Invoice {
    return new Invoice(
      doc.invoice_number,
      doc.client_id,
      doc.issue_date,
      doc.total,
      doc.details.map(detail => new InvoiceDetail(
        doc._id.toString(),
        detail.product_id,
        detail.quantity,
        detail.unit_price,
        detail.subtotal
      )),
      doc._id.toString()
    );
  }
}