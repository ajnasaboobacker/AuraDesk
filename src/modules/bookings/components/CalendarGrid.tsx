
import type { Booking, Staff } from '../types';
import { BookingCard } from './BookingCard';

interface CalendarGridProps {
  staffList: Staff[];
  bookings: Booking[];
  date: Date;

  onBookingClick: (booking: Booking) => void;
  onSlotClick: (staffId: string, time: Date) => void;
}

export const CalendarGrid = ({ staffList, bookings, date, onBookingClick, onSlotClick }: CalendarGridProps) => {
  // Calendar configuration
  const startHour = 9;
  const endHour = 18;
  const slotMinutes = 30; // 30-minute intervals
  
  const totalSlots = ((endHour - startHour) * 60) / slotMinutes;
  const slots = Array.from({ length: totalSlots }, (_, i) => {
    const hour = startHour + Math.floor((i * slotMinutes) / 60);
    const min = (i * slotMinutes) % 60;
    return { hour, min };
  });

  // Calculate top offset for a given time
  const getTopOffset = (time: Date) => {
    const h = time.getHours();
    const m = time.getMinutes();
    const minutesFromStart = (h - startHour) * 60 + m;
    return (minutesFromStart / slotMinutes) * 40; // 40px per 30 min slot
  };

  // Calculate height for a duration
  const getHeight = (start: Date, end: Date) => {
    const diffMs = end.getTime() - start.getTime();
    const diffMins = diffMs / (1000 * 60);
    return (diffMins / slotMinutes) * 40;
  };

  return (
    <div style={{ 
      display: 'flex', 
      flex: 1, 
      backgroundColor: 'var(--color-surface)',
      borderRadius: 'var(--radius-lg)',
      border: '1px solid var(--color-surface-container-high)',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Time Axis */}
      <div style={{ 
        width: '60px', 
        borderRight: '1px solid var(--color-surface-container-high)',
        backgroundColor: 'var(--color-surface-container-lowest)',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ height: '50px', borderBottom: '1px solid var(--color-surface-container-high)' }} /> {/* Header spacer */}
        <div style={{ flex: 1, position: 'relative', overflowY: 'hidden' }}>
          {slots.map((slot, i) => (
            <div key={i} style={{ 
              height: '40px', 
              boxSizing: 'border-box',
              borderBottom: i % 2 !== 0 ? '1px solid var(--color-surface-container-high)' : 'none',
              paddingRight: 'var(--spacing-2)',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'flex-end'
            }}>
              {slot.min === 0 && (
                <span style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', marginTop: '-8px' }}>
                  {slot.hour > 12 ? slot.hour - 12 : slot.hour}{slot.hour >= 12 ? 'pm' : 'am'}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Staff Columns (Day View) */}
      <div style={{ flex: 1, display: 'flex', overflowX: 'auto', overflowY: 'auto' }}>
        {staffList.map((staff, colIndex) => {
          // Filter bookings for this column
          const colBookings = bookings.filter(b => b.staffId === staff.id);

          return (
            <div key={staff.id} style={{ 
              flex: 1, 
              minWidth: '200px', 
              borderRight: colIndex < staffList.length - 1 ? '1px solid var(--color-surface-container-high)' : 'none',
              display: 'flex',
              flexDirection: 'column'
            }}>
              {/* Column Header */}
              <div style={{ 
                height: '50px', 
                borderBottom: '1px solid var(--color-surface-container-high)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 600,
                backgroundColor: 'var(--color-surface-container-lowest)',
                position: 'sticky',
                top: 0,
                zIndex: 20
              }}>
                {staff.firstName} {staff.lastName}
              </div>

              {/* Grid Slots */}
              <div style={{ position: 'relative', flex: 1 }}>
                {/* Background grid lines */}
                {slots.map((slot, i) => {
                  const clickDate = new Date(date);
                  clickDate.setHours(slot.hour, slot.min, 0, 0);
                  return (
                    <div 
                      key={i} 
                      onClick={() => onSlotClick(staff.id, clickDate)}
                      style={{ 
                        height: '40px', 
                        boxSizing: 'border-box',
                        borderBottom: '1px dashed var(--color-surface-container-high)',
                        cursor: 'crosshair'
                      }} 
                    />
                  );
                })}

                {/* Render Bookings */}
                {colBookings.map(booking => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onClick={onBookingClick}
                    style={{
                      top: `${getTopOffset(booking.startTime)}px`,
                      height: `${getHeight(booking.startTime, booking.endTime)}px`
                    }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
