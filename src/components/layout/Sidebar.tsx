import { NavLink } from 'react-router-dom';
import { LayoutDashboard, CalendarDays, Users, Scissors, UserSquare2, Crown, CreditCard, Package, BarChart2, MessageSquare, Settings } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Bookings', path: '/bookings', icon: CalendarDays },
  { name: 'Clients', path: '/clients', icon: Users },
  { name: 'Services', path: '/services', icon: Scissors },
  { name: 'Staff', path: '/staff', icon: UserSquare2 },
  { name: 'Memberships', path: '/memberships', icon: Crown },
  { name: 'Billing', path: '/billing', icon: CreditCard },
  { name: 'Inventory', path: '/inventory', icon: Package },
  { name: 'Reports', path: '/reports', icon: BarChart2 },
  { name: 'Marketing', path: '/marketing', icon: MessageSquare },
  { name: 'Settings', path: '/settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">Atelier</div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} strokeWidth={2} />
              <span className="label-md">{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
