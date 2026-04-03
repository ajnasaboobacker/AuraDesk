import { EmptyState } from '../components/ui/EmptyState';
import { LayoutDashboard, CalendarDays, Users, Scissors, UserSquare2, Crown, CreditCard, Package, BarChart2, MessageSquare, Settings } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ROUTE_DATA: Record<string, { title: string, description: string, icon: any }> = {
  '/dashboard': { title: 'Dashboard', description: 'Overview and vital active metrics.', icon: LayoutDashboard },
  '/bookings': { title: 'Bookings Calendar', description: 'Manage schedules and appointments.', icon: CalendarDays },
  '/clients': { title: 'Client Roster', description: 'Client profiles and history.', icon: Users },
  '/services': { title: 'Service Menu', description: 'Configure services and categories.', icon: Scissors },
  '/staff': { title: 'Staff Directory', description: 'Manage team schedules and roles.', icon: UserSquare2 },
  '/memberships': { title: 'Memberships', description: 'Tiered client programs and packages.', icon: Crown },
  '/billing': { title: 'Billing & Invoices', description: 'Transactions, checkouts, and ledgers.', icon: CreditCard },
  '/inventory': { title: 'Inventory Control', description: 'Product stock and retail management.', icon: Package },
  '/reports': { title: 'Reports & Analytics', description: 'Performance and financial data.', icon: BarChart2 },
  '/marketing': { title: 'Marketing Center', description: 'Campaigns and automated emails.', icon: MessageSquare },
  '/settings': { title: 'System Settings', description: 'Global app configuration.', icon: Settings },
};

export default function PlaceholderPage() {
  const location = useLocation();
  const data = ROUTE_DATA[location.pathname] || { title: 'Coming Soon', description: 'This module is under construction', icon: LayoutDashboard };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header style={{ marginBottom: 'var(--spacing-8)' }}>
        <h1 style={{ margin: 0, fontSize: '2rem', fontFamily: 'var(--font-serif)', letterSpacing: '-0.02em', color: 'var(--color-on-surface)' }}>
          {data.title}
        </h1>
        <p style={{ margin: 'var(--spacing-2) 0 0 0', color: 'var(--color-on-surface-variant)' }}>
          Structural foundation configured successfully.
        </p>
      </header>
      
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <EmptyState 
          title={`${data.title} Module Configured`}
          description={data.description}
          icon={data.icon}
        />
      </div>
    </div>
  );
}
