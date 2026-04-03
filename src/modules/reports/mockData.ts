
import type { RevenuePoint, ServiceMetric, StaffPerformance, RetentionStats, DashboardStats } from './types';

// Helper to generate last 30 days of revenue
const generateRevenueData = (): RevenuePoint[] => {
  const data: RevenuePoint[] = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    // Weekends have higher revenue
    const day = date.getDay();
    const isWeekend = day === 0 || day === 6 || day === 5;
    const base = isWeekend ? 1200 : 600;
    const random = Math.random() * 400;
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      revenue: Math.floor(base + random),
      appointments: Math.floor((base + random) / 80)
    });
  }
  return data;
};

export const REVENUE_DATA = generateRevenueData();

export const SERVICE_METRICS: ServiceMetric[] = [
  { name: 'Hair Services', count: 450, revenue: 32000, growth: 12 },
  { name: 'Nails & Manicure', count: 320, revenue: 14500, growth: -5 },
  { name: 'Massage & Spa', count: 180, revenue: 22000, growth: 18 },
  { name: 'Skin Care', count: 120, revenue: 11000, growth: 8 },
  { name: 'Retail Products', count: 210, revenue: 8500, growth: 15 },
];

export const STAFF_SCOREBOARD: StaffPerformance[] = [
  { id: '1', name: 'Elena Rodriguez', role: 'Senior Stylist', revenue: 12500, occupancy: 88, rating: 4.9, clients: 112 },
  { id: '2', name: 'Marcus Chen', role: 'Hair Specialist', revenue: 10800, occupancy: 82, rating: 4.8, clients: 95 },
  { id: '3', name: 'Sophie Dubois', role: 'Spa Therapist', revenue: 9200, occupancy: 75, rating: 5.0, clients: 72 },
  { id: '4', name: 'Jordan Smith', role: 'Nail Technician', revenue: 6400, occupancy: 92, rating: 4.7, clients: 128 },
  { id: '5', name: 'Mia Wong', role: 'Junior Stylist', revenue: 5800, occupancy: 65, rating: 4.6, clients: 58 },
];

export const RETENTION_DATA: RetentionStats = {
  newClients: 142,
  returningClients: 386,
  retentionRate: 73,
  churnRate: 8,
};

export const DASHBOARD_STATS: DashboardStats = {
  totalRevenue: 88500,
  revenueTrend: 12.5,
  totalAppointments: 1120,
  appointmentTrend: 8.2,
  avgTicket: 79.0,
  noShowRate: 3.4,
};
