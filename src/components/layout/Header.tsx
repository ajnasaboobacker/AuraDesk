import { Search, Bell, Plus, Building2, User } from 'lucide-react';
import { Button } from '../ui/Button';

export default function Header() {
  return (
    <header className="header" style={{ padding: '0 var(--spacing-6)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div className="header-search" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', backgroundColor: 'var(--color-surface-container-highest)', padding: 'var(--spacing-2) var(--spacing-4)', borderRadius: 'var(--radius-full)', width: '300px' }}>
        <Search size={16} color="var(--color-on-surface-variant)" />
        <input 
          type="text" 
          placeholder="Search clients, bookings..." 
          style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, fontSize: '0.875rem' }}
        />
      </div>

      <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
        <Button variant="ghost" size="icon" style={{ borderRadius: 'var(--radius-full)' }}>
          <Building2 size={18} />
        </Button>
        <Button variant="ghost" size="icon" style={{ borderRadius: 'var(--radius-full)' }}>
          <Bell size={18} />
        </Button>
        
        <Button variant="primary" style={{ padding: 'var(--spacing-2) var(--spacing-4)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
          <Plus size={16} />
          New Booking
        </Button>

        {/* User Profile */}
        <div 
          className="avatar" 
          style={{ marginLeft: 'var(--spacing-2)', cursor: 'pointer', flexShrink: 0 }}
        >
          <User size={18} />
        </div>
      </div>
    </header>
  );
}
