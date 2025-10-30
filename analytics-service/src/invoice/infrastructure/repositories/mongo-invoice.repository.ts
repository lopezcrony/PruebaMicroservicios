import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IInvoiceRepository } from '../../domain/repositories/invoice.repository';
import { Invoice, InvoiceDetail } from '../../domain/entities/invoice.entity';
import { InvoiceDocument } from '../schemas/invoice.schema';

@Injectable()
export class MongoInvoiceRepository implements IInvoiceRepository {
  constructor(
    @InjectModel('Invoice')
    private readonly invoiceModel: Model<InvoiceDocument>,
  ) {}

  async save(invoice: Invoice): Promise<Invoice> {
    
    const exists = await this.exists(invoice.invoice_number);
    if (exists) {
      throw new Error(`La factura con número ${invoice.invoice_number} ya existe en el sistema analítico`);
    }

    const createdInvoice = new this.invoiceModel({
      client_id: invoice.client_id,
      consecutive_id: invoice.consecutive_id,
      invoice_number: invoice.invoice_number,
      issue_date: invoice.issue_date,
      total: invoice.total,
      details: invoice.details.map(detail => ({
        invoice_id: detail.invoice_id,
        product_id: detail.product_id,
        quantity: detail.quantity,
        unit_price: detail.unit_price,
        subtotal: detail.subtotal
      }))
    });

    const saved = await createdInvoice.save();
    return this.mapToEntity(saved);
  }

  async findById(id: string): Promise<Invoice | null> {
    const invoice = await this.invoiceModel.findById(id).exec();
    return invoice ? this.mapToEntity(invoice) : null;
  }

  async findByInvoiceNumber(invoiceNumber: string): Promise<Invoice | null> {
    const invoice = await this.invoiceModel
      .findOne({ invoice_number: invoiceNumber })
      .exec();
    return invoice ? this.mapToEntity(invoice) : null;
  }

  async findAll(): Promise<Invoice[]> {
    const invoices = await this.invoiceModel.find().exec();
    return invoices.map(invoice => this.mapToEntity(invoice));
  }

  async exists(invoiceNumber: string): Promise<boolean> {
    const count = await this.invoiceModel.countDocuments({ invoice_number: invoiceNumber }).exec();
    return count > 0;
  }

  private mapToEntity(document: InvoiceDocument): Invoice {
    const details = document.details.map(
      detail =>
        new InvoiceDetail(
          detail.invoice_id,
          detail.product_id,
          detail.quantity,
          detail.unit_price,
          detail.subtotal,
          detail.id
        ),
    );

    return new Invoice(
      document.client_id,
      document.consecutive_id,
      document.invoice_number,
      document.issue_date,
      document.total,
      details,
      document._id?.toString()
    );
  }
}