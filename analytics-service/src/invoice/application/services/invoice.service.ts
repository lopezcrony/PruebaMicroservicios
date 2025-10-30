import { Injectable, Inject } from '@nestjs/common';
import { IInvoiceRepositoryToken } from '../../domain/repositories/invoice.repository';
import type { IInvoiceRepository } from '../../domain/repositories/invoice.repository';
import { CreateInvoiceDto } from '../dto/invoice.dto';
import { Invoice, InvoiceDetail } from '../../domain/entities/invoice.entity';

@Injectable()
export class InvoiceService {
  constructor(
    @Inject(IInvoiceRepositoryToken)
    private readonly invoiceRepository: IInvoiceRepository
  ) {}

  async create(createInvoiceDto: CreateInvoiceDto): Promise<Invoice> {
    
    // Validar que existan los datos necesarios
    if (!createInvoiceDto.details || !Array.isArray(createInvoiceDto.details)) {
      throw new Error('La factura debe contener detalles válidos');
    }

    // Validar cada detalle antes de mapear
    const details = createInvoiceDto.details.map(detail => {
      if (!detail.product || !detail.product.id) {
        throw new Error('Cada detalle debe contener un producto válido');
      }
      
      return new InvoiceDetail(
        createInvoiceDto.invoice_id || 0,
        detail.product.id,
        detail.quantity,
        parseFloat(detail.unit_price || '0'),
        parseFloat(detail.subtotal || '0')
      );
    });

    const invoice = new Invoice(
      createInvoiceDto.client.id,
      createInvoiceDto.invoice_id, // Usamos invoice_id como consecutive_id
      createInvoiceDto.invoice_number,
      new Date(createInvoiceDto.issue_date),
      parseFloat(createInvoiceDto.total),
      details
    );

    return this.invoiceRepository.save(invoice);
  }

  async findAll(): Promise<Invoice[]> {
    return this.invoiceRepository.findAll();
  }
}