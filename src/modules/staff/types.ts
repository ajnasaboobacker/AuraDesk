export type StaffRole =
  | 'Senior Stylist'
  | 'Stylist'
  | 'Colorist'
  | 'Nail Technician'
  | 'Esthetician'
  | 'Massage Therapist'
  | 'Salon Manager'
  | 'Receptionist';

export type StaffStatus = 'Active' | 'On Leave' | 'Inactive';

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface WorkingHours {
  day: DayOfWeek;
  isWorking: boolean;
  start: string; // "09:00"
  end: string;   // "18:00"
}

export interface LeaveDay {
  id: string;
  date: Date;
  reason: string;
}

export interface PerformanceMetrics {
  totalBookings: number;
  completedBookings: number;
  cancelledBookings: number;
  avgRating: number;       // 1–5
  totalRevenue: number;
  returnClientRate: number; // 0–100
}

export interface StaffMember {
  id: string;
  firstName: string;
  lastName: string;
  role: StaffRole;
  email: string;
  phone: string;
  avatar?: string;
  bio: string;
  branch: string;
  status: StaffStatus;
  joinedDate: Date;
  color: string;            // calendar accent colour

  // Scheduling
  workingHours: WorkingHours[];
  leaveDays: LeaveDay[];

  // Skills
  serviceIds: string[];      // IDs from services module mock data
  specialties: string[];     // freeform text labels

  // Commission
  commissionRate: number;    // %

  // Performance
  metrics: PerformanceMetrics;
}
