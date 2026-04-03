
import type { InvoiceItem } from '../types';

interface InvoiceSummaryProps {
  items: InvoiceItem[];
  taxRate?: number;
  tip?: number;
  discount?: number;
}

export function InvoiceSummary({ items, taxRate = 0.08, tip = 0, discount = 0 }: InvoiceSummaryProps) {
  const subtotal = items.reduce((acc, item) => {
    if (item.isCreditDeduction) return acc;
    return acc + (item.unitPrice * item.quantity);
  }, 0);

  const tax = subtotal * taxRate;
  const total = subtotal + tax + tip - discount;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)', padding: 'var(--spacing-4)', backgroundColor: 'var(--color-surface-container-low)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-surface-container-high)' }}>
      <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-on-surface-variant)' }}>Payment Summary</div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center' }}>
              <span style={{ color: 'var(--color-on-surface-variant)' }}>{item.quantity}×</span>
              <span style={{ fontWeight: 500 }}>{item.name}</span>
              {item.isCreditDeduction && <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: 600 }}>(Credit Used)</span>}
            </div>
            <span style={{ fontWeight: 600, textDecoration: item.isCreditDeduction ? 'line-through' : 'none', opacity: item.isCreditDeduction ? 0.5 : 1 }}>
              ${(item.unitPrice * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <div style={{ height: '1px', backgroundColor: 'var(--color-surface-container-high)', margin: 'var(--spacing-2) 0' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)', fontSize: '0.875rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--color-on-surface-variant)' }}>Subtotal</span>
          <span style={{ fontWeight: 600 }}>${subtotal.toFixed(2)}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--color-on-surface-variant)' }}>Tax ({(taxRate * 100).toFixed(0)}%)</span>
          <span style={{ fontWeight: 600 }}>${tax.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-error)' }}>
            <span>Discount</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
        )}
        {tip > 0 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-primary)' }}>
            <span>Tip</span>
            <span>+${tip.toFixed(2)}</span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'var(--spacing-2)', paddingTop: 'var(--spacing-3)', borderTop: '2px solid var(--color-surface-container-high)' }}>
        <span style={{ fontWeight: 700, fontSize: '1rem' }}>Total Amount</span>
        <span style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--color-primary)' }}>${total.toFixed(2)}</span>
      </div>
    </div>
  );
}
