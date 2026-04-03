import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import type { StaffMember, DayOfWeek } from '../types';

interface StaffFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  staff?: StaffMember | null;
  onSubmit: (data: Partial<StaffMember>) => void;
}

const ROLES = [
  'Senior Stylist', 'Stylist', 'Colorist', 'Nail Technician',
  'Esthetician', 'Massage Therapist', 'Salon Manager', 'Receptionist',
];

const BRANCHES = ['Main Branch', 'Downtown Branch', 'Spa Wing'];
const DAYS: DayOfWeek[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const FormField = ({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
    <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>
      {label}
    </label>
    {children}
    {hint && <span style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{hint}</span>}
  </div>
);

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

export const StaffFormDrawer = ({ isOpen, onClose, staff, onSubmit }: StaffFormDrawerProps) => {
  const isEditing = !!staff;
  const [workDays, setWorkDays] = useState<DayOfWeek[]>(
    staff?.workingHours.filter(h => h.isWorking).map(h => h.day) ??
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  );
  const [specialties, setSpecialties] = useState<string[]>(staff?.specialties ?? []);
  const [newSpecialty, setNewSpecialty] = useState('');

  if (!isOpen) return null;

  const toggleDay = (day: DayOfWeek) =>
    setWorkDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);

  const addSpecialty = () => {
    if (newSpecialty.trim()) {
      setSpecialties(prev => [...prev, newSpecialty.trim()]);
      setNewSpecialty('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ specialties, workingHours: DAYS.map(day => ({ day, isWorking: workDays.includes(day), start: '09:00', end: '18:00' })) });
  };

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 50, backgroundColor: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'flex-end' }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div style={{
        width: '100%', maxWidth: '500px',
        backgroundColor: 'var(--color-surface)',
        display: 'flex', flexDirection: 'column',
        animation: 'slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: 'var(--shadow-ambient)',
      }}>
        {/* Header */}
        <div style={{ padding: 'var(--spacing-6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--color-surface-container-high)', flexShrink: 0 }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
            {isEditing ? 'Edit Staff Member' : 'Add Staff Member'}
          </h2>
          <button onClick={onClose} style={{ width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: 'var(--spacing-6)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)', flex: 1 }}>

            {/* Personal Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <SectionHeader label="Personal Info" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                <FormField label="First Name"><Input placeholder="e.g. Sarah" defaultValue={staff?.firstName} required /></FormField>
                <FormField label="Last Name"><Input placeholder="e.g. Jenkins" defaultValue={staff?.lastName} required /></FormField>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                <FormField label="Phone"><Input type="tel" placeholder="(555) 000-0000" defaultValue={staff?.phone} /></FormField>
                <FormField label="Email"><Input type="email" placeholder="name@salon.com" defaultValue={staff?.email} /></FormField>
              </div>
              <FormField label="Bio / About">
                <Textarea placeholder="Brief professional bio..." defaultValue={staff?.bio} rows={2} />
              </FormField>
            </div>

            {/* Role & Branch */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <SectionHeader label="Employment Details" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                <FormField label="Role">
                  <select className="ui-input" defaultValue={staff?.role ?? 'Stylist'}>
                    {ROLES.map(r => <option key={r}>{r}</option>)}
                  </select>
                </FormField>
                <FormField label="Branch">
                  <select className="ui-input" defaultValue={staff?.branch ?? 'Main Branch'}>
                    {BRANCHES.map(b => <option key={b}>{b}</option>)}
                  </select>
                </FormField>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                <FormField label="Commission Rate (%)">
                  <Input type="number" min="0" max="100" step="1" placeholder="30" defaultValue={staff?.commissionRate} />
                </FormField>
                <FormField label="Joined Date">
                  <Input type="date" defaultValue={staff?.joinedDate ? staff.joinedDate.toISOString().split('T')[0] : new Date().toISOString().split('T')[0]} />
                </FormField>
              </div>
            </div>

            {/* Emergency Contact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <SectionHeader label="Emergency Contact" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                <FormField label="Contact Name"><Input placeholder="Full Name" /></FormField>
                <FormField label="Relationship">
                  <select className="ui-input">
                    <option>Spouse</option>
                    <option>Parent</option>
                    <option>Sibling</option>
                    <option>Friend</option>
                    <option>Other</option>
                  </select>
                </FormField>
              </div>
              <FormField label="Contact Phone"><Input type="tel" placeholder="(555) 000-0000" /></FormField>
            </div>

            {/* Working Days */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <SectionHeader label="Working Days" />
              <div style={{ display: 'flex', gap: 'var(--spacing-2)', flexWrap: 'wrap' }}>
                {DAYS.map(day => {
                  const active = workDays.includes(day);
                  return (
                    <button
                      key={day} type="button" onClick={() => toggleDay(day)}
                      style={{
                        width: 44, height: 44, borderRadius: 'var(--radius-md)',
                        border: `1.5px solid ${active ? 'var(--color-primary)' : 'var(--color-surface-container-high)'}`,
                        backgroundColor: active ? 'var(--color-primary)' : 'transparent',
                        color: active ? '#fff' : 'var(--color-on-surface-variant)',
                        cursor: 'pointer', fontWeight: active ? 600 : 400,
                        fontSize: '0.75rem', transition: 'all 0.15s',
                      }}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
                <FormField label="Start Time"><Input type="time" defaultValue="09:00" /></FormField>
                <FormField label="End Time"><Input type="time" defaultValue="18:00" /></FormField>
              </div>
            </div>

            {/* Specialties */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
              <SectionHeader label="Skills & Specialties" />
              <div style={{ display: 'flex', gap: 'var(--spacing-2)', flexWrap: 'wrap' }}>
                {specialties.map(sp => (
                  <div key={sp} style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--spacing-1)',
                    padding: 'var(--spacing-1) var(--spacing-3)',
                    backgroundColor: 'var(--color-surface-container-high)',
                    borderRadius: 'var(--radius-full)', fontSize: '0.8125rem',
                  }}>
                    {sp}
                    <button type="button" onClick={() => setSpecialties(p => p.filter(s => s !== sp))}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: 'var(--color-on-surface-variant)' }}>
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                <Input
                  placeholder="Add a specialty..."
                  value={newSpecialty}
                  onChange={e => setNewSpecialty(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSpecialty())}
                  style={{ flex: 1 }}
                />
                <Button variant="secondary" type="button" onClick={addSpecialty}>
                  <Plus size={16} />
                </Button>
              </div>
            </div>

          </div>

          {/* Footer */}
          <div style={{
            padding: 'var(--spacing-4) var(--spacing-6)',
            borderTop: '1px solid var(--color-surface-container-high)',
            display: 'flex', justifyContent: 'flex-end', gap: 'var(--spacing-3)', flexShrink: 0,
          }}>
            <Button variant="ghost" type="button" onClick={onClose}>Cancel</Button>
            <Button variant="primary" type="submit">{isEditing ? 'Save Changes' : 'Add Staff Member'}</Button>
          </div>
        </form>
      </div>
    </div>
  );
};
