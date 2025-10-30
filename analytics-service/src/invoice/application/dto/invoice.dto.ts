import { Type } from 'class-transformer';
import { IsString, IsNumber, IsDate, ValidateNested, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

class ProductDto {
  @ApiProperty({ description: 'ID del producto', example: 1 })
  @IsNumber()
  id: number;

  @ApiProperty({ description: 'Nombre del producto', example: 'Producto 1' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Precio del producto', example: 100.00 })
  @IsNumber()
  price: number;
}

class ClientDto {
  @ApiProperty({ description: 'ID del cliente', example: 1 })
  @IsNumber()
  id: number;

  @ApiProperty({ description: 'Nombre del cliente', example: 'Cliente 1' })
  @IsString()
  name: string;

  @ApiProperty({ description: 'Número de identificación del cliente', example: '12345678' })
  @IsString()
  identification: string;

  @ApiProperty({ description: 'Correo electrónico del cliente', example: 'cliente1@test.com' })
  @IsString()
  email: string;
}

export class InvoiceDetailDto {
  @ValidateNested()
  @Type(() => ProductDto)
  product: ProductDto;

  @IsNumber()
  quantity: number;

  @IsString()
  unit_price: string;

  @IsString()
  subtotal: string;
}

export class CreateInvoiceDto {
  @ApiProperty({ description: 'ID de la factura', example: 1 })
  @IsNumber()
  invoice_id: number;

  @ApiProperty({ description: 'Número de factura', example: 'FAC00000001' })
  @IsString()
  invoice_number: string;

  @ApiProperty({
    description: 'Información del cliente',
    type: ClientDto
  })
  @ValidateNested()
  @Type(() => ClientDto)
  client: ClientDto;

  @ApiProperty({ description: 'Total de la factura', example: '100.00' })
  @IsString()
  total: string;

  @ApiProperty({ description: 'Fecha de emisión', example: '2025-10-28T00:00:00Z' })
  @IsString()
  issue_date: string;

  @ApiProperty({
    description: 'Detalles de la factura',
    type: [InvoiceDetailDto]
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => InvoiceDetailDto)
  details: InvoiceDetailDto[];
}