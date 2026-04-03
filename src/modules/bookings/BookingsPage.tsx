import { useState } from 'react';
import { CalendarGrid } from './components/CalendarGrid';
import { BookingDrawer } from './components/BookingDrawer';
import { QuickBookModal } from './components/QuickBookModal';
import { MOCK_BOOKINGS, MOCK_STAFF, MOCK_SERVICES } from './mockData';
import type { Booking, BookingStatus } from './types';
import { Button } from '../../components/ui/Button';
import { Select } from '../../components/ui/Select';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { useToast } from '../../components/ui/Toast';

export default function BookingsPage() {
  const [date, setDate] = useState<Date>(new Date());
  
  // State for mock interactive data
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);
  
  // Modals / Drawers state
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  const [isQuickBookOpen, setIsQuickBookOpen] = useState(false);
  const [newBookingTemp, setNewBookingTemp] = useState<{ time: Date; staffId: string } | null>(null);

  const { toast: addToast } = useToast();

  const handleBookingClick = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsDrawerOpen(true);
  };

  const handleSlotClick = (staffId: string, time: Date) => {
    setNewBookingTemp({ time, staffId });
    setIsQuickBookOpen(true);
  };

  const handleStatusChange = (bookingId: string, newStatus: BookingStatus) => {
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
    addToast({ title: 'Status Updated', description: `Booking status changed to ${newStatus}`, type: 'success' });
    setIsDrawerOpen(false);
  };

  const handleCreateBooking = () => {
    // In a real app we'd collect data from the form
    addToast({ title: 'Booking Created', description: 'New booking added to schedule.', type: 'success' });
    setIsQuickBookOpen(false);
  };

  const formatDateHeader = (d: Date) => {
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-6)' }}>
      {/* Header Actions & Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
          <h1 className="headline-sm" style={{ margin: 0 }}>Schedule</h1>
          <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--color-surface-container-low)', borderRadius: 'var(--radius-md)', padding: 'var(--spacing-1)' }}>
            <Button variant="ghost" onClick={() => { const d = new Date(date); d.setDate(d.getDate() - 1); setDate(d); }} style={{ padding: 'var(--spacing-2)' }}><ChevronLeft size={16} /></Button>
            <span style={{ fontWeight: 500, minWidth: '150px', textAlign: 'center' }}>{formatDateHeader(date)}</span>
            <Button variant="ghost" onClick={() => { const d = new Date(date); d.setDate(d.getDate() + 1); setDate(d); }} style={{ padding: 'var(--spacing-2)' }}><ChevronRight size={16} /></Button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
          <Select style={{ width: '150px' }} defaultValue="day">
            <option value="day">Day View</option>
            <option value="week">Week View</option>
          </Select>
          <Button variant="secondary" onClick={() => setIsQuickBookOpen(true)}>Walk-in</Button>
          <Button variant="primary" onClick={() => setIsQuickBookOpen(true)}>
            <Plus size={16} /> New Booking
          </Button>
        </div>
      </div>

      {/* Calendar Grid Area */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
        <CalendarGrid 
          staffList={MOCK_STAFF} 
          bookings={bookings} 
          date={date} 

          onBookingClick={handleBookingClick}
          onSlotClick={handleSlotClick}
        />
      </div>

      <BookingDrawer 
        booking={selectedBooking} 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onStatusChange={handleStatusChange}
      />

      <QuickBookModal
        isOpen={isQuickBookOpen}
        onClose={() => setIsQuickBookOpen(false)}
        staffList={MOCK_STAFF}
        services={MOCK_SERVICES}
        prefilledTime={newBookingTemp?.time}
        prefilledStaffId={newBookingTemp?.staffId}
        onSubmit={handleCreateBooking}
      />
    </div>
  );
}
