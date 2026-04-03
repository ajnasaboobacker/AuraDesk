import { useState } from 'react';
import { X, Plus, Info } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { Drawer } from '../../../components/ui/Drawer';
import type { Membership, MembershipBenefit, MembershipFrequency } from '../types';

interface MembershipDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  membership?: Membership | null;
  onSubmit: (data: Partial<Membership>) => void;
}

const BENEFIT_TYPES: { value: MembershipBenefit['type']; label: string }[] = [
  { value: 'ServiceCredit', label: 'Service Credits' },
  { value: 'PercentageDiscount', label: 'Percentage Discount' },
  { value: 'RetailDiscount', label: 'Retail Discount' },
  { value: 'PriorityBooking', label: 'Priority Booking' },
  { value: 'FreeAddon', label: 'Free Add-on' },
];

const FREQUENCIES: MembershipFrequency[] = ['Monthly', 'Quarterly', 'Yearly'];

const FormField = ({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
      <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>
        {label}
      </label>
      {hint && (
        <div title={hint} style={{ cursor: 'help', display: 'flex', alignItems: 'center' }}>
          <Info size={14} style={{ color: 'var(--color-on-surface-variant)' }} />
        </div>
      )}
    </div>
    {children}
  </div>
);

export const MembershipDrawer = ({ isOpen, onClose, membership, onSubmit }: MembershipDrawerProps) => {
  const isEditing = !!membership;
  const [benefits, setBenefits] = useState<MembershipBenefit[]>(membership?.benefits ?? []);

  const addBenefit = () => {
    const newBen: MembershipBenefit = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'ServiceCredit',
      description: 'New benefit...',
    };
    setBenefits([...benefits, newBen]);
  };

  const updateBenefit = (id: string, updates: Partial<MembershipBenefit>) => {
    setBenefits(benefits.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const removeBenefit = (id: string) => {
    setBenefits(benefits.filter(b => b.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ benefits });
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Membership Plan' : 'Create Membership Plan'}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)', padding: 'var(--spacing-6)' }}>
        
        {/* Basic Info */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)', borderBottom: '1px solid var(--color-surface-container-high)', paddingBottom: 'var(--spacing-2)' }}>
            1. Plan Details
          </div>
          <FormField label="Membership Name"><Input placeholder="e.g. VIP Glow Club" defaultValue={membership?.name} required /></FormField>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
            <FormField label="Price ($)"><Input type="number" placeholder="99.00" defaultValue={membership?.price} required /></FormField>
            <FormField label="Billing Cycle">
              <select className="ui-input" defaultValue={membership?.frequency ?? 'Monthly'}>
                {FREQUENCIES.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </FormField>
          </div>
          <FormField label="Description"><Textarea placeholder="What makes this plan special?" defaultValue={membership?.description} rows={3} /></FormField>
          <FormField label="Theme Color">
            <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
              {['#D4AF37', '#1A1A1A', '#8E9AAF', '#F9EBEA', '#E8F6F3'].map(c => (
                <button
                  key={c} type="button"
                  style={{ width: 28, height: 28, borderRadius: '50%', backgroundColor: c, border: `2px solid ${membership?.color === c ? 'var(--color-on-surface)' : 'transparent'}`, cursor: 'pointer' }}
                />
              ))}
            </div>
          </FormField>
        </section>

        {/* Benefits Builder */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-surface-container-high)', paddingBottom: 'var(--spacing-2)' }}>
            <div style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)' }}>
              2. Benefits & Perks
            </div>
            <Button variant="ghost" size="sm" type="button" onClick={addBenefit}>
              <Plus size={14} /> Add Perk
            </Button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
            {benefits.map((benefit) => (
              <div key={benefit.id} style={{ padding: 'var(--spacing-4)', backgroundColor: 'var(--color-surface-container-lowest)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-surface-container-high)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                  <select 
                    style={{ flex: 1 }} className="ui-input" 
                    value={benefit.type}
                    onChange={e => updateBenefit(benefit.id, { type: e.target.value as any })}
                  >
                    {BENEFIT_TYPES.map(bt => <option key={bt.value} value={bt.value}>{bt.label}</option>)}
                  </select>
                  <Button variant="ghost" size="sm" type="button" onClick={() => removeBenefit(benefit.id)}>
                    <X size={14} />
                  </Button>
                </div>
                <Input 
                  placeholder="Describe the perk..." 
                  value={benefit.description}
                  onChange={e => updateBenefit(benefit.id, { description: e.target.value })}
                />
              </div>
            ))}
            {benefits.length === 0 && (
              <div style={{ textAlign: 'center', padding: 'var(--spacing-8)', color: 'var(--color-on-surface-variant)', backgroundColor: 'var(--color-surface-container-lowest)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--color-surface-container-high)' }}>
                No perks added yet.
              </div>
            )}
          </div>
        </section>

        {/* Visibility */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)', borderBottom: '1px solid var(--color-surface-container-high)', paddingBottom: 'var(--spacing-2)' }}>
            3. Availability
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
            <input type="checkbox" defaultChecked />
            <span style={{ fontSize: '0.875rem', color: 'var(--color-on-surface)' }}>Show in Online Booking Portal</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
            <input type="checkbox" defaultChecked={membership?.status === 'Active'} />
            <span style={{ fontSize: '0.875rem', color: 'var(--color-on-surface)' }}>Plan is Active and Sellable</span>
          </div>
        </section>

        <div style={{ marginTop: 'auto', display: 'flex', gap: 'var(--spacing-3)', justifyContent: 'flex-end', paddingTop: 'var(--spacing-4)', borderTop: '1px solid var(--color-surface-container-high)' }}>
          <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit">{isEditing ? 'Save Changes' : 'Create Plan'}</Button>
        </div>
      </form>
    </Drawer>
  );
};
