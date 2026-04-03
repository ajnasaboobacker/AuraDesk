
export type PaymentMethod = 'Cash' | 'Card' | 'Bank Transfer' | 'Wallet' | 'Package Credit' | 'Membership Credit';
export type InvoiceStatus = 'Paid' | 'Unpaid' | 'Refunded' | 'Partially Paid' | 'Cancelled';

export interface InvoiceItem {
  id: string;
  type: 'Service' | 'Product' | 'Addon' | 'Package';
  name: string;
  quantity: number;
  unitPrice: number;
  discountPrice?: number;
  isCreditDeduction?: boolean; // If true, price is effectively 0 for this item
}

export interface PaymentSplit {
  method: PaymentMethod;
  amount: number;
  transactionId?: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  status: InvoiceStatus;
  date: Date;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  tip: number;
  total: number;
  payments: PaymentSplit[];
  amountRemaining: number;
  notes?: string;
}

export interface Transaction {
  id: string;
  invoiceId: string;
  amount: number;
  method: PaymentMethod;
  date: Date;
  status: 'Completed' | 'Failed' | 'Refunded';
}
