import { Invoice } from '../entities/invoice.entity';

export const IInvoiceRepositoryToken = Symbol('IInvoiceRepository');

export interface IInvoiceRepository {
  save(invoice: Invoice): Promise<Invoice>;
  findById(id: string): Promise<Invoice | null>;
  findByInvoiceNumber(invoiceNumber: string): Promise<Invoice | null>;
  findAll(): Promise<Invoice[]>;
  exists(invoiceNumber: string): Promise<boolean>;
}

