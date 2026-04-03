import { useState } from 'react';
import { Plus, Info, Trash2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { Drawer } from '../../../components/ui/Drawer';
import type { Package } from '../types';

interface PackageDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  pkg?: Package | null;
  onSubmit: (data: Partial<Package>) => void;
}

const FormField = ({ label, children, hint, extra }: { label: string; children: React.ReactNode; hint?: string; extra?: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
      {extra}
    </div>
    {children}
  </div>
);

export const PackageDrawer = ({ isOpen, onClose, pkg, onSubmit }: PackageDrawerProps) => {
  const isEditing = !!pkg;
  const [services, setServices] = useState(pkg?.services ?? []);

  const addService = () => {
    setServices([...services, { serviceId: '', quantity: 1 }]);
  };

  const updateService = (index: number, updates: any) => {
    const list = [...services];
    list[index] = { ...list[index], ...updates };
    setServices(list);
  };

  const removeService = (index: number) => {
    setServices(services.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ services });
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Package bundle' : 'Create Service Package'}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)', padding: 'var(--spacing-6)' }}>
        
        {/* Basic Info */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)', borderBottom: '1px solid var(--color-surface-container-high)', paddingBottom: 'var(--spacing-2)' }}>
            1. Bundle Info
          </div>
          <FormField label="Package Name"><Input placeholder="e.g. 5x Balayage Bundle" defaultValue={pkg?.name} required /></FormField>
          <FormField label="Description"><Textarea placeholder="What's included in this bundle?" defaultValue={pkg?.description} rows={3} /></FormField>
        </section>

        {/* Contents Builder */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <SectionHeader label="2. Services in Bundle" action={<Button variant="ghost" size="sm" type="button" onClick={addService}><Plus size={14} /></Button>} />
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
            {services.map((svc: any, i: number) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 60px auto', gap: 'var(--spacing-2)', alignItems: 'center' }}>
                <select 
                  className="ui-input" 
                  value={svc.serviceId}
                  onChange={e => updateService(i, { serviceId: e.target.value })}
                >
                  <option value="">Select Service...</option>
                  <option value="svc-1">Women's Haircut</option>
                  <option value="svc-5">Gel Manicure</option>
                </select>
                <Input 
                  type="number" min="1" 
                  value={svc.quantity}
                  onChange={e => updateService(i, { quantity: parseInt(e.target.value) })}
                />
                <Button variant="ghost" size="sm" type="button" onClick={() => removeService(i)}>
                  <Trash2 size={14} />
                </Button>
              </div>
            ))}
            {services.length === 0 && (
              <div style={{ textAlign: 'center', padding: 'var(--spacing-8)', color: 'var(--color-on-surface-variant)', backgroundColor: 'var(--color-surface-container-lowest)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--color-surface-container-high)' }}>
                No services added to this bundle.
              </div>
            )}
          </div>
        </section>

        {/* Pricing & Expiry */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)', borderBottom: '1px solid var(--color-surface-container-high)', paddingBottom: 'var(--spacing-2)' }}>
            3. Pricing & Expiry
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
            <FormField label="Retail Value ($)"><Input type="number" placeholder="250.00" defaultValue={pkg?.retailValue} required /></FormField>
            <FormField label="Package Price ($)"><Input type="number" placeholder="200.00" defaultValue={pkg?.price} required /></FormField>
          </div>
          <FormField label="Expires In (Months)" hint="Leave blank for no expiration">
            <Input type="number" placeholder="e.g. 12" defaultValue={pkg?.expiresInMonths} />
          </FormField>
        </section>

        <div style={{ marginTop: 'auto', display: 'flex', gap: 'var(--spacing-3)', justifyContent: 'flex-end', paddingTop: 'var(--spacing-4)', borderTop: '1px solid var(--color-surface-container-high)' }}>
          <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
          <Button variant="primary" type="submit">{isEditing ? 'Save bundle' : 'Create Package'}</Button>
        </div>
      </form>
    </Drawer>
  );
};

const SectionHeader = ({ label, action }: { label: string; action?: React.ReactNode }) => (
  <div style={{
    fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase',
    letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)',
    paddingBottom: 'var(--spacing-2)',
    borderBottom: '1px solid var(--color-surface-container-high)',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  }}>
    <span>{label}</span>
    {action}
  </div>
);
