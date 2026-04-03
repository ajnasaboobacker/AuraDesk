
import { useState, useMemo } from 'react';
import { User, Plus, Trash2, CreditCard, Banknote, Landmark, Wallet, CheckCircle2, Printer, Mail, Share2, Tag } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Drawer } from '../../../components/ui/Drawer';
import { Badge } from '../../../components/ui/Badge';
import { Input } from '../../../components/ui/Input';
import { InvoiceSummary } from './InvoiceSummary';
import { MOCK_CLIENTS } from '../../clients/mockData';
import type { InvoiceItem, PaymentMethod, PaymentSplit } from '../types';
import type { Client } from '../../clients/types';

interface CheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

type CheckoutStep = 'Selection' | 'Adjustments' | 'Payment' | 'Confirmation';

export default function CheckoutDrawer({ isOpen, onClose }: CheckoutDrawerProps) {
  const [step, setStep] = useState<CheckoutStep>('Selection');
  const [selectedClientId, setSelectedClientId] = useState('');
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', type: 'Service', name: "Full Balayage", quantity: 1, unitPrice: 210 },
    { id: '2', type: 'Addon', name: "Silk Protein Mask", quantity: 1, unitPrice: 25 },
  ]);
  const [discount, setDiscount] = useState(0);
  const [tip, setTip] = useState(0);
  const [payments, setPayments] = useState<PaymentSplit[]>([]);

  const selectedClient = useMemo(() => MOCK_CLIENTS.find((c: Client) => c.id === selectedClientId), [selectedClientId]);

  // Calculations
  const subtotal = useMemo(() => items.reduce((acc, item) => item.isCreditDeduction ? acc : acc + item.unitPrice, 0), [items]);
  const tax = subtotal * 0.08;
  const total = subtotal + tax + tip - discount;
  const amountPaid = payments.reduce((acc, p) => acc + p.amount, 0);
  const amountRemaining = total - amountPaid;

  const handleNext = () => {
    if (step === 'Selection') setStep('Adjustments');
    else if (step === 'Adjustments') setStep('Payment');
    else if (step === 'Payment') setStep('Confirmation');
  };

  const handleBack = () => {
    if (step === 'Adjustments') setStep('Selection');
    else if (step === 'Payment') setStep('Adjustments');
  };

  const addPayment = (method: PaymentMethod) => {
    if (amountRemaining <= 0) return;
    setPayments([...payments, { method, amount: amountRemaining }]);
  };

  const removePayment = (index: number) => {
    setPayments(payments.filter((_, i) => i !== index));
  };

  const toggleCredit = (itemId: string) => {
    setItems(items.map(item => 
      item.id === itemId ? { ...item, isCreditDeduction: !item.isCreditDeduction } : item
    ));
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Checkout">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        
        {/* Step Progress */}
        <div style={{ display: 'flex', gap: 'var(--spacing-2)', padding: 'var(--spacing-4)', borderBottom: '1px solid var(--color-surface-container-high)', backgroundColor: 'var(--color-surface-container-low)' }}>
          {['Selection', 'Adjustments', 'Payment', 'Confirmation'].map((s, i) => (
            <div key={s} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ 
                width: 24, height: 24, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: step === s ? 'var(--color-primary)' : (i < ['Selection', 'Adjustments', 'Payment', 'Confirmation'].indexOf(step) ? 'var(--color-success)' : 'var(--color-surface-container-high)'),
                color: step === s || i < ['Selection', 'Adjustments', 'Payment', 'Confirmation'].indexOf(step) ? 'white' : 'var(--color-on-surface-variant)',
                fontSize: '0.75rem', fontWeight: 700
              }}>
                {i < ['Selection', 'Adjustments', 'Payment', 'Confirmation'].indexOf(step) ? <CheckCircle2 size={14} /> : i + 1}
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: step === s ? 'var(--color-on-surface)' : 'var(--color-on-surface-variant)' }}>{s}</span>
              {i < 3 && <div style={{ flex: 1, height: 2, backgroundColor: 'var(--color-surface-container-high)' }} />}
            </div>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--spacing-6)' }}>
          {step === 'Selection' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
              <h3 className="title-md" style={{ margin: 0 }}>Select Client & Services</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--color-on-surface-variant)' }} />
                  <select 
                    className="ui-input" 
                    style={{ paddingLeft: 36 }}
                    value={selectedClientId}
                    onChange={e => setSelectedClientId(e.target.value)}
                  >
                    <option value="">Select a Client or "Walk-in Guest"</option>
                    {MOCK_CLIENTS.map((c: Client) => <option key={c.id} value={c.id}>{c.firstName} {c.lastName}</option>)}
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Invoice Items</span>
                    <Button variant="secondary" size="sm"><Plus size={14} /> Add Service/Product</Button>
                  </div>
                  {items.map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--spacing-3)', backgroundColor: 'var(--color-surface-container-low)', borderRadius: 'var(--radius-md)' }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{item.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{item.type}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
                        <div style={{ fontWeight: 700 }}>${item.unitPrice.toFixed(2)}</div>
                        <Button variant="ghost" size="sm" style={{ color: 'var(--color-error)' }}><Trash2 size={14} /></Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 'Adjustments' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
              <h3 className="title-md" style={{ margin: 0 }}>Add Discounts & Credits</h3>
              
              {/* Package Credits Section */}
              {selectedClient?.packageBalance ? (
                <div style={{ padding: 'var(--spacing-4)', border: '1px solid var(--color-primary-container)', backgroundColor: 'var(--color-surface-container-low)', borderRadius: 'var(--radius-lg)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--spacing-3)' }}>
                    <Tag size={16} style={{ color: 'var(--color-primary)' }} />
                    <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>Available Package Sessions</span>
                  </div>
                  <p style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-3)' }}>
                    {selectedClient.firstName} has <strong>{selectedClient.packageBalance}</strong> "Blowout" credits remaining.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {items.filter((i: InvoiceItem) => i.type === 'Service').map((item: InvoiceItem) => (
                      <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.875rem' }}>{item.name}</span>
                        <Button 
                          variant={item.isCreditDeduction ? 'primary' : 'secondary'} 
                          size="sm"
                          onClick={() => toggleCredit(item.id)}
                        >
                          {item.isCreditDeduction ? 'Credit Applied' : 'Use Session Credit'}
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: 4 }}>Discount ($)</label>
                  <Input type="number" value={discount} onChange={(e: any) => setDiscount(Number(e.target.value))} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, marginBottom: 4 }}>Tip ($)</label>
                  <Input type="number" value={tip} onChange={(e: any) => setTip(Number(e.target.value))} />
                </div>
              </div>

              <InvoiceSummary items={items} discount={discount} tip={tip} />
            </div>
          )}

          {step === 'Payment' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
              <h3 className="title-md" style={{ margin: 0 }}>Payment Method</h3>
              
              <div style={{ backgroundColor: 'var(--color-surface-container-high)', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-on-surface-variant)', textTransform: 'uppercase' }}>Remaining to Pay</span>
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-primary)' }}>${amountRemaining.toFixed(2)}</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--spacing-3)' }}>
                {[
                  { id: 'Cash', icon: Banknote, label: 'Cash' },
                  { id: 'Card', icon: CreditCard, label: 'Credit Card' },
                  { id: 'Bank Transfer', icon: Landmark, label: 'Transfer' },
                  { id: 'Wallet', icon: Wallet, label: 'Wallet' },
                ].map(m => (
                  <Button 
                    key={m.id} 
                    variant="secondary" 
                    style={{ height: 64, display: 'flex', flexDirection: 'column', gap: 4, borderRadius: 'var(--radius-lg)' }}
                    onClick={() => addPayment(m.id as PaymentMethod)}
                    disabled={amountRemaining <= 0}
                  >
                    <m.icon size={20} />
                    <span style={{ fontSize: '0.75rem', fontWeight: 700 }}>{m.label}</span>
                  </Button>
                ))}
              </div>

              {payments.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>Payment Mixture</span>
                  {payments.map((p, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--spacing-3)', backgroundColor: 'var(--color-surface-container-low)', borderRadius: 'var(--radius-md)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Badge variant="success">{p.method}</Badge>
                        <span style={{ fontWeight: 600 }}>${p.amount.toFixed(2)}</span>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => removePayment(i)}><Trash2 size={14} /></Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 'Confirmation' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', backgroundColor: 'var(--color-success-container)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-2)' }}>
                <CheckCircle2 size={48} />
              </div>
              <div>
                <h3 className="headline-sm" style={{ margin: '0 0 8px 0' }}>Payment Successful!</h3>
                <p style={{ color: 'var(--color-on-surface-variant)', margin: 0 }}>Invoice <strong>#INV-2026-042</strong> has been marked as paid.</p>
              </div>

              <div style={{ width: '100%', maxWidth: 400 }}>
                <InvoiceSummary items={items} discount={discount} tip={tip} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-4)', width: '100%' }}>
                <Button variant="secondary" style={{ display: 'flex', flexDirection: 'column', gap: 8, height: 'auto', padding: 'var(--spacing-4)' }}>
                  <Printer size={20} /> <span style={{ fontSize: '0.75rem' }}>Print Receipt</span>
                </Button>
                <Button variant="secondary" style={{ display: 'flex', flexDirection: 'column', gap: 8, height: 'auto', padding: 'var(--spacing-4)' }}>
                  <Mail size={20} /> <span style={{ fontSize: '0.75rem' }}>Email Client</span>
                </Button>
                <Button variant="secondary" style={{ display: 'flex', flexDirection: 'column', gap: 8, height: 'auto', padding: 'var(--spacing-4)' }}>
                  <Share2 size={20} /> <span style={{ fontSize: '0.75rem' }}>Share Link</span>
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div style={{ padding: 'var(--spacing-6)', borderTop: '1px solid var(--color-surface-container-high)', display: 'flex', justifyContent: 'space-between', gap: 'var(--spacing-4)' }}>
          {step !== 'Confirmation' ? (
            <>
              <Button variant="ghost" onClick={step === 'Selection' ? onClose : handleBack} style={{ flex: 1 }}>
                {step === 'Selection' ? 'Cancel' : 'Back'}
              </Button>
              <Button 
                variant="primary" 
                onClick={handleNext} 
                style={{ flex: 2 }}
                disabled={step === 'Payment' && amountRemaining > 0}
              >
                {step === 'Payment' ? 'Complete Payment' : 'Next Step'}
              </Button>
            </>
          ) : (
            <Button variant="primary" onClick={onClose} style={{ width: '100%' }}>Done</Button>
          )}
        </div>
      </div>
    </Drawer>
  );
}
