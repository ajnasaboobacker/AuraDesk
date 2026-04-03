
export interface RevenuePoint {
  date: string;
  revenue: number;
  appointments: number;
}

export interface ServiceMetric {
  name: string;
  count: number;
  revenue: number;
  growth: number; // percentage
}

export interface StaffPerformance {
  id: string;
  name: string;
  role: string;
  revenue: number;
  occupancy: number; // percentage
  rating: number;
  clients: number;
}

export interface RetentionStats {
  newClients: number;
  returningClients: number;
  retentionRate: number;
  churnRate: number;
}

export interface DashboardStats {
  totalRevenue: number;
  revenueTrend: number;
  totalAppointments: number;
  appointmentTrend: number;
  avgTicket: number;
  noShowRate: number;
}

export type DateRange = '7d' | '30d' | '90d' | '12m' | 'custom';
