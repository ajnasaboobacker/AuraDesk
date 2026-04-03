
import type { Invoice, Transaction } from './types';

export const MOCK_INVOICES: Invoice[] = [
  {
    id: 'inv-1',
    invoiceNumber: 'INV-2026-001',
    clientId: 'cl-1', // Elena Vance
    clientName: 'Elena Vance',
    status: 'Paid',
    date: new Date('2026-04-01T10:30:00'),
    items: [
      { id: 'item-1', type: 'Service', name: "Women's Haircut & Blowdry", quantity: 1, unitPrice: 85 },
      { id: 'item-2', type: 'Addon', name: 'Silk Protein Mask', quantity: 1, unitPrice: 25 },
    ],
    subtotal: 110,
    tax: 8.80,
    tip: 20,
    total: 138.80,
    payments: [{ method: 'Card', amount: 138.80 }],
    amountRemaining: 0,
  },
  {
    id: 'inv-2',
    invoiceNumber: 'INV-2026-002',
    clientId: 'cl-2', // Julianne Moore
    clientName: 'Julianne Moore',
    status: 'Paid',
    date: new Date('2026-04-01T14:15:00'),
    items: [
      { id: 'item-3', type: 'Service', name: 'Full Balayage', quantity: 1, unitPrice: 210 },
      { id: 'item-4', type: 'Service', name: 'Root Touch-Up', quantity: 1, unitPrice: 75, isCreditDeduction: true },
    ],
    subtotal: 210, // Only Balayage is charged
    tax: 16.80,
    tip: 50,
    total: 276.80,
    payments: [
      { method: 'Cash', amount: 100 },
      { method: 'Card', amount: 176.80 },
    ],
    amountRemaining: 0,
    notes: 'Used Package Credit for Root Touch-Up',
  },
  {
    id: 'inv-3',
    invoiceNumber: 'INV-2026-003',
    clientId: 'cl-4', // Sophia Loren
    clientName: 'Sophia Loren',
    status: 'Unpaid',
    date: new Date('2026-04-02T16:00:00'),
    items: [
      { id: 'item-5', type: 'Service', name: 'Swedish Massage (60 min)', quantity: 1, unitPrice: 95 },
    ],
    subtotal: 95,
    tax: 7.60,
    tip: 0,
    total: 102.60,
    payments: [],
    amountRemaining: 102.60,
  },
  {
    id: 'inv-4',
    invoiceNumber: 'INV-2026-004',
    clientId: 'cl-3', // Marcus Aurelius
    clientName: 'Marcus Aurelius',
    status: 'Refunded',
    date: new Date('2026-03-28T11:00:00'),
    items: [
      { id: 'item-6', type: 'Service', name: "Men's Haircut", quantity: 1, unitPrice: 45 },
    ],
    subtotal: 45,
    tax: 3.60,
    tip: 10,
    total: 58.60,
    payments: [{ method: 'Card', amount: 58.60 }],
    amountRemaining: 0,
  },
];

export const RECENT_TRANSACTIONS: Transaction[] = [
  { id: 'tx-1', invoiceId: 'inv-1', amount: 138.80, method: 'Card', date: new Date('2026-04-01T10:45:00'), status: 'Completed' },
  { id: 'tx-2', invoiceId: 'inv-2', amount: 100.00, method: 'Cash', date: new Date('2026-04-01T15:10:00'), status: 'Completed' },
  { id: 'tx-3', invoiceId: 'inv-2', amount: 176.80, method: 'Card', date: new Date('2026-04-01T15:11:00'), status: 'Completed' },
  { id: 'tx-4', invoiceId: 'inv-4', amount: 58.60, method: 'Card', date: new Date('2026-03-30T09:00:00'), status: 'Refunded' },
];
