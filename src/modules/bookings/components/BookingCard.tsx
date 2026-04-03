
import type { Booking } from '../types';
import { BookingStatusBadge } from './BookingStatusBadge';

interface BookingCardProps {
  booking: Booking;
  onClick: (booking: Booking) => void;
  style?: React.CSSProperties;
}

export const BookingCard = ({ booking, onClick, style }: BookingCardProps) => {
  const formatTime = (date: Date) => 
    date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  return (
    <div
      onClick={() => onClick(booking)}
      style={{
        position: 'absolute',
        left: '4px',
        right: '4px',
        backgroundColor: 'var(--color-surface)',
        borderLeft: '3px solid var(--color-primary)',
        borderRadius: 'var(--radius-sm)',
        padding: 'var(--spacing-2)',
        boxShadow: 'var(--shadow-sm)',
        cursor: 'pointer',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-1)',
        zIndex: 10,
        ...style
      }}
      className="booking-card hover-lift"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-on-surface)' }}>
          {formatTime(booking.startTime)}
        </span>
        <BookingStatusBadge status={booking.status} style={{ transform: 'scale(0.85)', transformOrigin: 'top right' }} />
      </div>
      <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-on-surface)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
        {booking.client?.firstName} {booking.client?.lastName}
      </div>
      <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
        {booking.service?.name}
      </div>
    </div>
  );
};
