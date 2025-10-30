import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { InvoiceController } from './infrastructure/controllers/invoice.controller';
import { InvoiceService } from './application/services/invoice.service';
import { MongoInvoiceRepository } from './infrastructure/persistence/mongo-invoice.repository';
import { IInvoiceRepositoryToken } from './domain/repositories/invoice.repository';
import { InvoiceSchemaFactory } from './infrastructure/persistence/invoice.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Invoice', schema: InvoiceSchemaFactory }
    ])
  ],
  controllers: [InvoiceController],
  providers: [
    InvoiceService,
    {
      provide: IInvoiceRepositoryToken,
      useClass: MongoInvoiceRepository
    }
  ],
})
export class InvoiceModule {}