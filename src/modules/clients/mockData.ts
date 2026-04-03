import type { Client } from './types';

const today = new Date();
const lastWeek = new Date(today);
lastWeek.setDate(today.getDate() - 7);
const nextWeek = new Date(today);
nextWeek.setDate(today.getDate() + 7);

export const MOCK_CLIENTS: Client[] = [
  {
    id: 'c1',
    firstName: 'Emma',
    lastName: 'Thompson',
    email: 'emma.t@example.com',
    phone: '(555) 123-4567',
    avatar: 'https://i.pravatar.cc/150?u=emma',
    totalVisits: 14,
    totalSpend: 2450.00,
    lastVisitDate: lastWeek,
    joinedDate: new Date('2023-01-15'),
    preferredStaffId: 's1', // Maps to staff 1 from bookings
    allergies: ['Ammonia', 'Latex'],
    formulaNotes: 'Color: Redken 1/2 6N + 1/2 7NW with 20 vol. Highlights: Flash Lift 20 vol.',
    generalNotes: 'Prefers quiet appointments. Drinks sparkling water.',
    status: 'VIP',
    tags: ['Color Client', 'VIP'],
    membershipStatus: 'Gold Tier',
    packageBalance: 2, // Blowouts remaining
    upcomingAppointments: [
      { id: 'ap1', date: nextWeek, serviceName: 'Full Balayage & Cut', staffName: 'Sarah Jenkins' }
    ],
    pastVisits: [
      { id: 'pv1', date: lastWeek, serviceName: 'Root Touch-up', staffName: 'Sarah Jenkins', price: 120, status: 'Completed' },
      { id: 'pv2', date: new Date('2024-01-10'), serviceName: 'Full Balayage & Cut', staffName: 'Sarah Jenkins', price: 280, status: 'Completed' },
    ]
  },
  {
    id: 'c2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'm.chen@example.com',
    phone: '(555) 987-6543',
    totalVisits: 3,
    totalSpend: 150.00,
    lastVisitDate: new Date('2024-02-05'),
    joinedDate: new Date('2023-11-20'),
    allergies: [],
    formulaNotes: '',
    generalNotes: 'Usually calls to book same-day.',
    status: 'Active',
    tags: ['Haircut Only'],
    upcomingAppointments: [],
    pastVisits: [
      { id: 'pv3', date: new Date('2024-02-05'), serviceName: 'Men\'s Haircut', staffName: 'Marcus Wright', price: 50, status: 'Completed' }
    ]
  },
  {
    id: 'c3',
    firstName: 'Sophia',
    lastName: 'Martinez',
    email: 'smartinez@example.com',
    phone: '(555) 456-7890',
    avatar: 'https://i.pravatar.cc/150?u=sophia',
    totalVisits: 1,
    totalSpend: 85.00,
    lastVisitDate: new Date('2023-08-14'),
    joinedDate: new Date('2023-08-14'),
    allergies: [],
    formulaNotes: '',
    generalNotes: 'Was unhappy with wait time on first visit.',
    status: 'Churn Risk',
    tags: ['Needs Follow-up'],
    upcomingAppointments: [],
    pastVisits: [
      { id: 'pv4', date: new Date('2023-08-14'), serviceName: 'Gel Manicure', staffName: 'Elena Rodriguez', price: 85, status: 'Completed' }
    ]
  },
  {
    id: 'c4',
    firstName: 'Olivia',
    lastName: 'Williams',
    email: 'olivia.w@example.com',
    phone: '(555) 222-3344',
    totalVisits: 0,
    totalSpend: 0,
    joinedDate: today,
    allergies: ['Nut oils'],
    formulaNotes: '',
    generalNotes: 'New online booking.',
    status: 'New',
    tags: ['New Client'],
    upcomingAppointments: [
      { id: 'ap2', date: nextWeek, serviceName: 'Deep Conditioning Treatment', staffName: 'Elena Rodriguez' }
    ],
    pastVisits: []
  }
];
