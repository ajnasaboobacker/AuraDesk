
import { Drawer } from '../../../components/ui/Drawer';
import { Button } from '../../../components/ui/Button';
import { BookingStatusBadge } from './BookingStatusBadge';
import type { Booking, BookingStatus } from '../types';

interface BookingDrawerProps {
  booking: Booking | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusChange: (bookingId: string, newStatus: BookingStatus) => void;
}

export const BookingDrawer = ({ booking, isOpen, onClose, onStatusChange }: BookingDrawerProps) => {
  if (!booking) return null;

  return (
    <Drawer isOpen={isOpen} onClose={onClose} title="Booking Details">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
        
        {/* Status Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <BookingStatusBadge status={booking.status} />
          <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>
            {booking.startTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })} - {booking.endTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
          </span>
        </div>

        {/* Client Info */}
        <div>
          <h3 style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-2)' }}>Client</h3>
          <div style={{ fontSize: '1.125rem', fontWeight: 500 }}>
            {booking.client?.firstName} {booking.client?.lastName}
            {booking.client?.isVIP && <span style={{ marginLeft: '8px', fontSize: '0.75rem', padding: '2px 6px', background: 'var(--color-primary-container)', color: 'var(--color-on-primary)', borderRadius: '4px' }}>VIP</span>}
          </div>
          <div style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', marginTop: 'var(--spacing-1)' }}>
            {booking.client?.phone} • {booking.client?.email}
          </div>
        </div>

        {/* Service Info */}
        <div>
          <h3 style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-2)' }}>Service</h3>
          <div style={{ fontWeight: 500 }}>{booking.service?.name}</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>
            with {booking.staff?.firstName} {booking.staff?.lastName}
          </div>
          <div style={{ fontSize: '0.875rem', marginTop: 'var(--spacing-1)' }}>
            ${booking.service?.price} • {booking.paymentStatus}
          </div>
        </div>

        {/* Notes */}
        {booking.notes && (
          <div>
            <h3 style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-2)' }}>Notes</h3>
            <p style={{ fontSize: '0.875rem', backgroundColor: 'var(--color-surface-container-low)', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)' }}>
              {booking.notes}
            </p>
          </div>
        )}

        <hr style={{ border: 'none', borderTop: '1px solid var(--color-surface-container-high)', margin: 'var(--spacing-2) 0' }} />

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
          <h3 style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>Quick Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-3)' }}>
            <Button variant="secondary" onClick={() => onStatusChange(booking.id, 'Arrived')}>Mark Arrived</Button>
            <Button variant="secondary" onClick={() => onStatusChange(booking.id, 'Completed')}>Checkout</Button>
          </div>
          <Button variant="ghost" style={{ color: 'var(--color-error)' }} onClick={() => onStatusChange(booking.id, 'Cancelled')}>
            Cancel Booking
          </Button>
        </div>
      </div>
    </Drawer>
  );
};
