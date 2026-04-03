export type BookingStatus = 'Pending' | 'Confirmed' | 'Arrived' | 'In Service' | 'Completed' | 'Cancelled' | 'No-show';

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  isVIP?: boolean;
}

export interface Staff {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  avatarUrl?: string;
  color?: string; // Optional color coding for calendar column
}

export interface Service {
  id: string;
  name: string;
  durationMinutes: number;
  price: number;
  category: string;
}

export interface Booking {
  id: string;
  clientId: string;
  client?: Client;
  staffId: string;
  staff?: Staff;
  serviceId: string;
  service?: Service;
  startTime: Date;
  endTime: Date;
  status: BookingStatus;
  paymentStatus: 'Unpaid' | 'Partial' | 'Paid';
  notes?: string;
}
