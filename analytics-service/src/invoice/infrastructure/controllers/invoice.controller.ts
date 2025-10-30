import { Controller, Post, Body, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { InvoiceService } from '../../application/services/invoice.service';
import { CreateInvoiceDto } from '../../application/dto/invoice.dto';

@ApiTags('Facturas')
@Controller({
  path: 'facturas',
  version: '1'
})
export class InvoiceController {
  constructor(private readonly invoiceService: InvoiceService) {}

  @Post('recibir')
  @ApiOperation({ summary: 'Registrar nueva factura', description: 'Recibe y registra una nueva factura en el sistema analítico' })
  @ApiBody({
    type: CreateInvoiceDto,
    description: 'Datos de la factura a registrar'
  })
  @ApiResponse({
    status: 200,
    description: 'Factura registrada correctamente',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'ok' },
        message: { type: 'string', example: 'Factura registrada en el sistema analítico' }
      }
    }
  })
  @ApiResponse({
    status: 400,
    description: 'Datos inválidos o factura duplicada',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'error' },
        message: { type: 'string', example: 'Datos de factura inválidos o incompletos' }
      }
    }
  })
  async create(@Body() body: any) {
    try {
      // Si los datos están en data, usar esos datos
      const rawData = body.data || body;
      
      // Validar que los datos sean correctos
      if (!this.isValidInvoiceData(rawData)) {
        return {
          status: 'error',
          message: 'Datos de factura inválidos o incompletos'
        };
      }

      // Crear la factura con los datos validados
      await this.invoiceService.create(rawData as CreateInvoiceDto);
      
      return {
        status: 'ok',
        message: 'Factura registrada en el sistema analítico'
      };
      
    } catch (error) {
      console.error('NestJS - Error al crear factura:', error);

      // Si es un error de duplicado, devolver mensaje específico
      if (error.message && error.message.includes('ya existe en el sistema analítico')) {
        return {
          status: 'error',
          message: error.message
        };
      }

      // Para otros errores, mensaje genérico
      return {
        status: 'error',
        message: 'Error al procesar la factura'
      };
    }
  }

  private isValidInvoiceData(data: any): boolean {
    return !!(data?.invoice_number && data?.client?.id && data?.client?.name &&
           Array.isArray(data?.details) && data?.total && data?.issue_date);
  }

  @Get()
  async findAll() {
    return {
      status: 'ok',
      data: await this.invoiceService.findAll()
    };
  }
}