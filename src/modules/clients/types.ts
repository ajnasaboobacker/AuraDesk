export type ClientStatus = 'Active' | 'Churn Risk' | 'VIP' | 'New';

export interface UpcomingAppointment {
  id: string;
  date: Date;
  serviceName: string;
  staffName: string;
}

export interface PastVisit {
  id: string;
  date: Date;
  serviceName: string;
  staffName: string;
  price: number;
  status: 'Completed' | 'No-show' | 'Cancelled';
}

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  
  // Salon CRM Metrics
  totalVisits: number;
  totalSpend: number;
  lastVisitDate?: Date;
  joinedDate: Date;
  
  // Preferences
  preferredStaffId?: string;
  allergies: string[];
  formulaNotes: string;
  generalNotes: string;
  
  // Loyalty & Segmentation
  status: ClientStatus;
  tags: string[];
  membershipStatus?: string;
  packageBalance?: number;
  
  // Relational context (for mock demo)
  upcomingAppointments: UpcomingAppointment[];
  pastVisits: PastVisit[];
}
