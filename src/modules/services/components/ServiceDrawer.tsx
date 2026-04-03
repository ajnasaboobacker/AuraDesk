import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import { Badge } from '../../../components/ui/Badge';
import { ALL_CATEGORIES } from '../mockData';
import type { Service, ServiceAddon } from '../types';

interface ServiceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  service?: Service | null;
  onSubmit: (data: Partial<Service>) => void;
}

const STAFF_OPTIONS = [
  { id: 's1', name: 'Sarah Jenkins' },
  { id: 's2', name: 'Elena Rodriguez' },
  { id: 's3', name: 'Marcus Wright' },
  { id: 's4', name: 'Priya Patel' },
  { id: 's5', name: 'James Kim' },
];

const FormField = ({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
    <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>
      {label}
    </label>
    {children}
    {hint && <span style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{hint}</span>}
  </div>
);

export const ServiceDrawer = ({ isOpen, onClose, service, onSubmit }: ServiceDrawerProps) => {
  const isEditing = !!service;
  const [addons, setAddons] = useState<ServiceAddon[]>(service?.addons ?? []);
  const [selectedStaff, setSelectedStaff] = useState<string[]>(service?.assignedStaffIds ?? []);
  const [onlineBooking, setOnlineBooking] = useState(service?.onlineBooking ?? true);

  if (!isOpen) return null;

  const toggleStaff = (id: string) =>
    setSelectedStaff(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);

  const addAddon = () =>
    setAddons(prev => [...prev, { id: `new-${Date.now()}`, name: '', price: 0, duration: 0 }]);

  const removeAddon = (id: string) =>
    setAddons(prev => prev.filter(a => a.id !== id));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ assignedStaffIds: selectedStaff, addons, onlineBooking });
  };

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 50,
        backgroundColor: 'rgba(0,0,0,0.4)',
        backdropFilter: 'blur(4px)',
        display: 'flex', justifyContent: 'flex-end',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          width: '100%', maxWidth: '520px',
          backgroundColor: 'var(--color-surface)',
          display: 'flex', flexDirection: 'column',
          animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          boxShadow: 'var(--shadow-ambient)',
        }}
      >
        {/* Header */}
        <div style={{
          padding: 'var(--spacing-6)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderBottom: '1px solid var(--color-surface-container-high)',
          flexShrink: 0,
        }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
            {isEditing ? 'Edit Service' : 'New Service'}
          </h2>
          <button
            onClick={onClose}
            style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', borderRadius: 'var(--radius-sm)' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable form body */}
        <form onSubmit={handleSubmit} style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: 'var(--spacing-6)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-5)', flex: 1 }}>

            {/* Basic Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <div style={{
                fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)',
                paddingBottom: 'var(--spacing-2)',
                borderBottom: '1px solid var(--color-surface-container-high)',
              }}>
                Basic Info
              </div>

              <FormField label="Service Name">
                <Input placeholder="e.g. Full Balayage" defaultValue={service?.name} required />
              </FormField>

              <FormField label="Description">
                <Textarea placeholder="Short description of the service..." defaultValue={service?.description} rows={2} />
              </FormField>

              <FormField label="Category">
                <select
                  className="ui-input"
                  defaultValue={service?.category ?? 'Hair'}
                  style={{ cursor: 'pointer' }}
                >
                  {ALL_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </FormField>
            </div>

            {/* Pricing & Duration */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <div style={{
                fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)',
                paddingBottom: 'var(--spacing-2)',
                borderBottom: '1px solid var(--color-surface-container-high)',
              }}>
                Pricing & Duration
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                <FormField label="Duration (minutes)">
                  <Input type="number" min="5" step="5" placeholder="60" defaultValue={service?.duration} required />
                </FormField>
                <FormField label="Price ($)">
                  <Input type="number" min="0" step="0.01" placeholder="0.00" defaultValue={service?.price} required />
                </FormField>
              </div>

              <FormField label="Discounted Price ($)" hint="Leave blank if no discount applies">
                <Input type="number" min="0" step="0.01" placeholder="Optional" defaultValue={service?.discountedPrice} />
              </FormField>
            </div>

            {/* Add-ons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <div style={{
                fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)',
                paddingBottom: 'var(--spacing-2)',
                borderBottom: '1px solid var(--color-surface-container-high)',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}>
                <span>Add-ons</span>
                <button
                  type="button"
                  onClick={addAddon}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 4,
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'var(--color-primary)', fontSize: '0.75rem', fontWeight: 600,
                  }}
                >
                  <Plus size={13} /> Add
                </button>
              </div>

              {addons.length === 0 && (
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>
                  No add-ons yet. Click <strong>Add</strong> to create one.
                </p>
              )}

              {addons.map((addon) => (
                <div key={addon.id} style={{
                  display: 'grid', gridTemplateColumns: '1fr 80px 80px 32px',
                  gap: 'var(--spacing-3)', alignItems: 'center',
                }}>
                  <Input placeholder="Add-on name" defaultValue={addon.name} />
                  <Input type="number" placeholder="Price" defaultValue={addon.price} min="0" />
                  <Input type="number" placeholder="Mins" defaultValue={addon.duration} min="0" />
                  <button
                    type="button"
                    onClick={() => removeAddon(addon.id)}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      width: 32, height: 32, background: 'none', border: 'none',
                      cursor: 'pointer', color: 'var(--color-error, #e11d48)', borderRadius: 'var(--radius-sm)',
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            {/* Staff Assignment */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <div style={{
                fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)',
                paddingBottom: 'var(--spacing-2)',
                borderBottom: '1px solid var(--color-surface-container-high)',
              }}>
                Assigned Staff
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2)' }}>
                {STAFF_OPTIONS.map(staff => {
                  const active = selectedStaff.includes(staff.id);
                  return (
                    <button
                      key={staff.id}
                      type="button"
                      onClick={() => toggleStaff(staff.id)}
                      style={{
                        padding: 'var(--spacing-2) var(--spacing-4)',
                        borderRadius: 'var(--radius-full)',
                        border: `1.5px solid ${active ? 'var(--color-primary)' : 'var(--color-surface-container-high)'}`,
                        backgroundColor: active ? 'var(--color-primary)' : 'transparent',
                        color: active ? '#fff' : 'var(--color-on-surface)',
                        cursor: 'pointer',
                        fontSize: '0.875rem',
                        fontWeight: active ? 600 : 400,
                        transition: 'all 0.15s',
                      }}
                    >
                      {staff.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Settings */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <div style={{
                fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase',
                letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)',
                paddingBottom: 'var(--spacing-2)',
                borderBottom: '1px solid var(--color-surface-container-high)',
              }}>
                Settings
              </div>

              <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '0.9375rem' }}>Online Booking</div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)' }}>
                    Allow clients to book this service via your booking link
                  </div>
                </div>
                <div
                  onClick={() => setOnlineBooking(v => !v)}
                  style={{
                    width: 44, height: 24, borderRadius: 12, cursor: 'pointer',
                    backgroundColor: onlineBooking ? 'var(--color-primary)' : 'var(--color-surface-container-high)',
                    position: 'relative', transition: 'background-color 0.2s', flexShrink: 0,
                  }}
                >
                  <div style={{
                    position: 'absolute', top: 3, left: onlineBooking ? 22 : 3,
                    width: 18, height: 18, borderRadius: '50%',
                    backgroundColor: '#fff',
                    transition: 'left 0.2s',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  }} />
                </div>
              </label>
            </div>

          </div>

          {/* Footer Actions */}
          <div style={{
            padding: 'var(--spacing-4) var(--spacing-6)',
            borderTop: '1px solid var(--color-surface-container-high)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            flexShrink: 0,
          }}>
            {isEditing && (
              <Badge variant="warning" style={{ cursor: 'pointer' }}>Archive Service</Badge>
            )}
            <div style={{ display: 'flex', gap: 'var(--spacing-3)', marginLeft: 'auto' }}>
              <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
              <Button variant="primary" type="submit">
                {isEditing ? 'Save Changes' : 'Create Service'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
