
import { Modal } from '../../../components/ui/Modal';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import type { Staff, Service } from '../types';

interface QuickBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  staffList: Staff[];
  services: Service[];
  prefilledTime?: Date;
  prefilledStaffId?: string;
  onSubmit: (data: any) => void;
}

export const QuickBookModal = ({ isOpen, onClose, staffList, services, prefilledTime, prefilledStaffId, onSubmit }: QuickBookModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="New Booking">
      <form onSubmit={(e) => { e.preventDefault(); onSubmit({}); }}>
        <div style={{ padding: 'var(--spacing-6)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
              <div>
                <label className="label-sm" style={{ display: 'block', marginBottom: 'var(--spacing-1)' }}>Date</label>
                <Input type="date" value={prefilledTime ? prefilledTime.toISOString().split('T')[0] : ''} readOnly />
              </div>
              <div>
                <label className="label-sm" style={{ display: 'block', marginBottom: 'var(--spacing-1)' }}>Time</label>
                <Input type="time" value={prefilledTime ? prefilledTime.toTimeString().slice(0,5) : ''} readOnly />
              </div>
            </div>

            <div>
              <label className="label-sm" style={{ display: 'block', marginBottom: 'var(--spacing-1)' }}>Client</label>
              <Select>
                <option value="">Select or search client...</option>
                <option value="walk_in">Walk-in Client</option>
                <option value="c1">Olivia Bennett</option>
                <option value="c2">Daniel Kim</option>
              </Select>
            </div>

            <div>
              <label className="label-sm" style={{ display: 'block', marginBottom: 'var(--spacing-1)' }}>Service</label>
              <Select>
                <option value="">Select a service...</option>
                {services.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.durationMinutes}m) - ${s.price}</option>
                ))}
              </Select>
            </div>

            <div>
              <label className="label-sm" style={{ display: 'block', marginBottom: 'var(--spacing-1)' }}>Staff</label>
              <Select defaultValue={prefilledStaffId || ""}>
                <option value="">Anyone available</option>
                {staffList.map(s => (
                  <option key={s.id} value={s.id}>{s.firstName} {s.lastName}</option>
                ))}
              </Select>
            </div>

          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--spacing-3)', padding: 'var(--spacing-4) var(--spacing-6)', borderTop: '1px solid var(--color-surface-container-high)' }}>
          <Button variant="ghost" onClick={onClose} type="button">Cancel</Button>
          <Button variant="primary" type="submit">Confirm Booking</Button>
        </div>
      </form>
    </Modal>
  );
};
