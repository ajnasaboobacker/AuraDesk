import type { Booking, Client, Service, Staff } from './types';

const generateTodayWithOffset = (hour: number, minute: number = 0) => {
  const d = new Date();
  d.setHours(hour, minute, 0, 0);
  return d;
};

export const MOCK_STAFF: Staff[] = [
  { id: 's1', firstName: 'Elena', lastName: 'R.', role: 'Senior Stylist' },
  { id: 's2', firstName: 'Marcus', lastName: 'T.', role: 'Color Specialist' },
  { id: 's3', firstName: 'Sophie', lastName: 'L.', role: 'Nail Technician' },
  { id: 's4', firstName: 'James', lastName: 'W.', role: 'Stylist' },
];

export const MOCK_SERVICES: Service[] = [
  { id: 'srv1', name: 'Signature Cut & Style', durationMinutes: 60, price: 85, category: 'Hair' },
  { id: 'srv2', name: 'Balayage Color', durationMinutes: 180, price: 210, category: 'Color' },
  { id: 'srv3', name: 'Gel Manicure', durationMinutes: 45, price: 45, category: 'Nails' },
  { id: 'srv4', name: 'Men\'s Grooming', durationMinutes: 30, price: 40, category: 'Hair' },
];

export const MOCK_CLIENTS: Client[] = [
  { id: 'c1', firstName: 'Olivia', lastName: 'Bennett', phone: '555-0101', email: 'olivia@example.com', isVIP: true },
  { id: 'c2', firstName: 'Daniel', lastName: 'Kim', phone: '555-0102', email: 'daniel@example.com' },
  { id: 'c3', firstName: 'Emma', lastName: 'Watson', phone: '555-0103', email: 'emma@example.com' },
  { id: 'c4', firstName: 'Michael', lastName: 'Chen', phone: '555-0104', email: 'michael@example.com' },
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    clientId: 'c1',
    client: MOCK_CLIENTS[0],
    staffId: 's1',
    staff: MOCK_STAFF[0],
    serviceId: 'srv1',
    service: MOCK_SERVICES[0],
    startTime: generateTodayWithOffset(9, 0),
    endTime: generateTodayWithOffset(10, 0),
    status: 'Completed',
    paymentStatus: 'Paid',
    notes: 'Client prefers cold water.'
  },
  {
    id: 'b2',
    clientId: 'c2',
    client: MOCK_CLIENTS[1],
    staffId: 's2',
    staff: MOCK_STAFF[1],
    serviceId: 'srv2',
    service: MOCK_SERVICES[1],
    startTime: generateTodayWithOffset(10, 30),
    endTime: generateTodayWithOffset(13, 30),
    status: 'In Service',
    paymentStatus: 'Unpaid'
  },
  {
    id: 'b3',
    clientId: 'c3',
    client: MOCK_CLIENTS[2],
    staffId: 's3',
    staff: MOCK_STAFF[2],
    serviceId: 'srv3',
    service: MOCK_SERVICES[2],
    startTime: generateTodayWithOffset(14, 0),
    endTime: generateTodayWithOffset(14, 45),
    status: 'Confirmed',
    paymentStatus: 'Unpaid'
  },
  {
    id: 'b4',
    clientId: 'c4',
    client: MOCK_CLIENTS[3],
    staffId: 's4',
    staff: MOCK_STAFF[3],
    serviceId: 'srv4',
    service: MOCK_SERVICES[3],
    startTime: generateTodayWithOffset(15, 0),
    endTime: generateTodayWithOffset(15, 30),
    status: 'Pending',
    paymentStatus: 'Unpaid'
  }
];
