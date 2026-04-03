import { useState } from 'react';
import { Plus, Search, CreditCard, Filter, Download, CheckCircle, Clock, AlertTriangle, RefreshCcw } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Tabs } from '../../components/ui/Tabs';
import { MOCK_INVOICES, RECENT_TRANSACTIONS } from './mockData';
import { CheckoutDrawer } from './components';
import type { Invoice, Transaction } from './types';

const getStatusVariant = (status: string): 'success' | 'warning' | 'neutral' | 'danger' => {
  switch (status) {
    case 'Paid':
    case 'Completed': return 'success';
    case 'Unpaid': return 'warning';
    case 'Refunded': return 'neutral';
    case 'Cancelled': return 'danger';
    case 'Partially Paid': return 'warning';
    default: return 'neutral';
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Paid':
    case 'Completed': return <CheckCircle size={14} />;
    case 'Unpaid': return <Clock size={14} />;
    case 'Refunded': return <RefreshCcw size={14} />;
    case 'Cancelled': return <AlertTriangle size={14} />;
    default: return null;
  }
};

export default function BillingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const filteredInvoices: Invoice[] = MOCK_INVOICES.filter((inv: Invoice) =>
    inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.clientName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTransactions: Transaction[] = RECENT_TRANSACTIONS.filter((tx: Transaction) =>
    tx.invoiceId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const InvoiceList = () => (
    <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-surface-container-high)', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
        <thead>
          <tr style={{ backgroundColor: 'var(--color-surface-container-low)', textAlign: 'left', borderBottom: '1px solid var(--color-surface-container-high)' }}>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Invoice</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Client</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Date</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Total</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Status</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600, textAlign: 'right' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredInvoices.map(inv => (
            <tr key={inv.id} style={{ borderBottom: '1px solid var(--color-surface-container-high)', transition: 'background-color 0.2s' }}>
              <td style={{ padding: 'var(--spacing-4)' }}>
                <div style={{ fontWeight: 600, color: 'var(--color-primary)' }}>{inv.invoiceNumber}</div>
              </td>
              <td style={{ padding: 'var(--spacing-4)', fontWeight: 500 }}>{inv.clientName}</td>
              <td style={{ padding: 'var(--spacing-4)', color: 'var(--color-on-surface-variant)' }}>
                {inv.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </td>
              <td style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>${inv.total.toFixed(2)}</td>
              <td style={{ padding: 'var(--spacing-4)' }}>
                <Badge variant={getStatusVariant(inv.status)} style={{ display: 'flex', alignItems: 'center', gap: '4px', width: 'fit-content' }}>
                  {getStatusIcon(inv.status)} {inv.status}
                </Badge>
              </td>
              <td style={{ padding: 'var(--spacing-4)', textAlign: 'right' }}>
                <Button variant="ghost" size="sm"><Download size={14} /></Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const TransactionList = () => (
    <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-surface-container-high)', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
        <thead>
          <tr style={{ backgroundColor: 'var(--color-surface-container-low)', textAlign: 'left', borderBottom: '1px solid var(--color-surface-container-high)' }}>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>ID</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Invoice</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Method</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Amount</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Date</th>
            <th style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.map(tx => (
            <tr key={tx.id} style={{ borderBottom: '1px solid var(--color-surface-container-high)' }}>
              <td style={{ padding: 'var(--spacing-4)', color: 'var(--color-on-surface-variant)' }}>{tx.id}</td>
              <td style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>{tx.invoiceId}</td>
              <td style={{ padding: 'var(--spacing-4)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <CreditCard size={14} style={{ opacity: 0.7 }} /> {tx.method}
                </div>
              </td>
              <td style={{ padding: 'var(--spacing-4)', fontWeight: 600 }}>${tx.amount.toFixed(2)}</td>
              <td style={{ padding: 'var(--spacing-4)', color: 'var(--color-on-surface-variant)' }}>
                {tx.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </td>
              <td style={{ padding: 'var(--spacing-4)' }}>
                <Badge variant={getStatusVariant(tx.status)}>{tx.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const tabs = [
    { id: 'Invoices', label: 'Invoices', content: <InvoiceList /> },
    { id: 'Transactions', label: 'Transactions', content: <TransactionList /> },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="headline-sm" style={{ margin: 0 }}>Billing & Payments</h1>
          <p style={{ color: 'var(--color-on-surface-variant)', margin: 0, fontSize: '0.875rem' }}>
            Manage invoices, track payments, and checkout clients.
          </p>
        </div>
        <Button variant="primary" onClick={() => setCheckoutOpen(true)} style={{ padding: '0 var(--spacing-6)', height: 48, borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-ambient)' }}>
          <Plus size={18} /> New Checkout
        </Button>
      </div>

      {/* Stats Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--spacing-4)' }}>
        {[
          { label: 'Today Revenue', value: '$1,240', change: '+12%', color: 'var(--color-primary)' },
          { label: 'Unpaid Invoices', value: '4', change: 'Action Required', color: '#F59E0B' },
          { label: 'Success Rate', value: '98.5%', change: 'Last 30 days', color: '#10B981' },
          { label: 'Avg Ticket', value: '$85.50', change: '+5%', color: '#6366F1' },
        ].map((stat, i) => (
          <div key={i} style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-surface-container-high)', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-lg)', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-on-surface-variant)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{stat.label}</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: stat.color }}>{stat.value}</div>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{stat.change}</span>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--spacing-4)', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
          <Search size={16} style={{ position: 'absolute', left: 'var(--spacing-3)', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-on-surface-variant)' }} />
          <input
            className="ui-input"
            style={{ paddingLeft: '2.5rem' }}
            placeholder="Search invoice #, client name..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
          <Button variant="secondary" size="sm"><Filter size={16} /> Filters</Button>
          <Button variant="secondary" size="sm"><Download size={16} /> Export</Button>
        </div>
      </div>

      {/* Lists */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <Tabs tabs={tabs} />
      </div>

      <CheckoutDrawer
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
