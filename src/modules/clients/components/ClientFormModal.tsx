import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Textarea } from '../../../components/ui/Textarea';
import type { Client } from '../types';

interface ClientFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  client?: Client | null;
  onSubmit: (data: Partial<Client>) => void;
}

// Thin label wrapper for form fields since Input doesn't have a built-in label prop
const FormField = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
    <label style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>
      {label}
    </label>
    {children}
  </div>
);

export const ClientFormModal = ({ isOpen, onClose, client, onSubmit }: ClientFormModalProps) => {
  const isEditing = !!client;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({});
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={isEditing ? 'Edit Client' : 'New Client'}>
      <form onSubmit={handleSubmit}>
        <div style={{ padding: 'var(--spacing-6)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
            <FormField label="First Name">
              <Input placeholder="e.g. Jane" defaultValue={client?.firstName} required />
            </FormField>
            <FormField label="Last Name">
              <Input placeholder="e.g. Doe" defaultValue={client?.lastName} required />
            </FormField>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
            <FormField label="Phone Number">
              <Input type="tel" placeholder="(555) 000-0000" defaultValue={client?.phone} required />
            </FormField>
            <FormField label="Email Address">
              <Input type="email" placeholder="jane@example.com" defaultValue={client?.email} />
            </FormField>
          </div>

          <FormField label="Allergies / Sensitivities">
            <Input
              placeholder="e.g. Latex, Nuts (comma separated)"
              defaultValue={client?.allergies?.join(', ')}
            />
          </FormField>

          <FormField label="General Notes">
            <Textarea
              placeholder="Preferences, coffee order, conversation topics..."
              defaultValue={client?.generalNotes}
              rows={3}
            />
          </FormField>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 'var(--spacing-3)',
          padding: 'var(--spacing-4) var(--spacing-6)',
          borderTop: '1px solid var(--color-surface-container-high)',
        }}>
          <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
          <Button variant="primary" type="submit">{isEditing ? 'Save Changes' : 'Create Client'}</Button>
        </div>
      </form>
    </Modal>
  );
};
