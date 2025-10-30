export class InvoiceDetail {
  constructor(
    public invoice_id: number,
    public product_id: number,
    public quantity: number,
    public unit_price: number,
    public subtotal: number,
    public id?: number
  ) {}
}

export class Invoice {
  constructor(
    public client_id: number,
    public consecutive_id: number,
    public invoice_number: string,
    public issue_date: Date,
    public total: number,
    public details: InvoiceDetail[],
    public id?: string
  ) {}
}