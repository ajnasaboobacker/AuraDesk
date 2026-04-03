import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Users, Phone, Mail } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { MOCK_STAFF, ROLE_COLORS } from './mockData';
import { StaffFormDrawer } from './components/StaffFormDrawer';
import type { StaffMember } from './types';

const getStatusVariant = (status: StaffMember['status']) => {
  switch (status) {
    case 'Active': return 'success';
    case 'On Leave': return 'warning';
    case 'Inactive': return 'neutral';
  }
};

const StaffCard = ({ member, onClick }: { member: StaffMember; onClick: () => void }) => (
  <div
    onClick={onClick}
    style={{
      backgroundColor: 'var(--color-surface)',
      border: '1px solid var(--color-surface-container-high)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--spacing-5)',
      cursor: 'pointer',
      transition: 'box-shadow 0.2s, transform 0.15s',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-4)',
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-ambient)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none'; }}
  >
    {/* Top: Avatar + Name + Status */}
    <div style={{ display: 'flex', gap: 'var(--spacing-4)', alignItems: 'flex-start' }}>
      {member.avatar ? (
        <img src={member.avatar} alt="" style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
      ) : (
        <div style={{
          width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
          backgroundColor: member.color + '22',
          border: `2px solid ${member.color}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.1rem', fontWeight: 600, color: member.color,
        }}>
          {member.firstName[0]}{member.lastName[0]}
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: 2 }}>
          {member.firstName} {member.lastName}
        </div>
        <div style={{ fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-2)' }}>
          {member.role}
        </div>
        <Badge variant={getStatusVariant(member.status)}>{member.status}</Badge>
      </div>
    </div>

    {/* Contact Summary */}
    <div style={{ display: 'flex', gap: 'var(--spacing-4)', fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-1)' }}>
        <Phone size={12} /> {member.phone}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-1)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        <Mail size={12} /> {member.email}
      </div>
    </div>

    {/* Specialties */}
    {member.specialties.length > 0 && (
      <div style={{ display: 'flex', gap: 'var(--spacing-2)', flexWrap: 'wrap' }}>
        {member.specialties.slice(0, 3).map(sp => (
          <span key={sp} style={{
            fontSize: '0.75rem', padding: '2px 10px',
            backgroundColor: 'var(--color-surface-container-highest)',
            borderRadius: 'var(--radius-full)', color: 'var(--color-on-surface-variant)',
          }}>{sp}</span>
        ))}
        {member.specialties.length > 3 && (
          <span style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', padding: '2px 4px' }}>
            +{member.specialties.length - 3} more
          </span>
        )}
      </div>
    )}

    {/* Bottom: Branch + Metrics */}
    <div style={{
      display: 'flex', justifyContent: 'space-between',
      borderTop: '1px solid var(--color-surface-container-high)',
      paddingTop: 'var(--spacing-3)', fontSize: '0.8125rem',
    }}>
      <span style={{ color: 'var(--color-on-surface-variant)' }}>{member.branch}</span>
      <div style={{ display: 'flex', gap: 'var(--spacing-4)' }}>
        <span>
          <strong style={{ color: 'var(--color-primary)' }}>★ {member.metrics.avgRating.toFixed(1)}</strong>
        </span>
        <span style={{ color: 'var(--color-on-surface-variant)' }}>
          {member.metrics.totalBookings} bookings
        </span>
      </div>
    </div>
  </div>
);

const SkeletonCard = () => (
  <div style={{
    backgroundColor: 'var(--color-surface)',
    border: '1px solid var(--color-surface-container-high)',
    borderRadius: 'var(--radius-lg)',
    padding: 'var(--spacing-5)',
    display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)',
    opacity: 0.6,
  }}>
    <div style={{ display: 'flex', gap: 'var(--spacing-4)', alignItems: 'center' }}>
      <div style={{ width: 52, height: 52, borderRadius: '50%', backgroundColor: 'var(--color-surface-container-high)' }} />
      <div style={{ flex: 1 }}>
        <div style={{ height: 14, width: '60%', backgroundColor: 'var(--color-surface-container-high)', borderRadius: 2, marginBottom: 8 }} />
        <div style={{ height: 10, width: '40%', backgroundColor: 'var(--color-surface-container-high)', borderRadius: 2 }} />
      </div>
    </div>
    <div style={{ height: 10, width: '80%', backgroundColor: 'var(--color-surface-container-high)', borderRadius: 2 }} />
    <div style={{ display: 'flex', gap: 8 }}>
      <div style={{ height: 20, width: 60, backgroundColor: 'var(--color-surface-container-high)', borderRadius: 10 }} />
      <div style={{ height: 20, width: 60, backgroundColor: 'var(--color-surface-container-high)', borderRadius: 10 }} />
    </div>
  </div>
);

// Working days heatmap strip
const AvailabilityStrip = ({ member }: { member: StaffMember }) => (
  <div style={{ display: 'flex', gap: 3 }}>
    {member.workingHours.map(h => (
      <div
        key={h.day}
        title={h.isWorking ? `${h.day}: ${h.start}–${h.end}` : `${h.day}: Off`}
        style={{
          width: 20, height: 20, borderRadius: 4,
          backgroundColor: h.isWorking ? member.color + '99' : 'var(--color-surface-container-highest)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '0.5rem', fontWeight: 700, color: h.isWorking ? '#fff' : 'var(--color-on-surface-variant)',
        }}
      >
        {h.day[0]}
      </div>
    ))}
  </div>
);

export default function StaffListPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const uniqueRoles = ['All', ...Array.from(new Set(MOCK_STAFF.map(s => s.role)))];

  const filtered = MOCK_STAFF.filter(s => {
    const matchesSearch = `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.branch.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'All' || s.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-6)' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="headline-sm" style={{ margin: 0 }}>Staff</h1>
        <Button variant="primary" onClick={() => setDrawerOpen(true)}>
          <Plus size={16} /> Add Staff Member
        </Button>
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', maxWidth: 360, flex: 1 }}>
          <Search size={16} style={{ position: 'absolute', left: 'var(--spacing-3)', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-on-surface-variant)', pointerEvents: 'none' }} />
          <input className="ui-input" style={{ paddingLeft: 'var(--spacing-10)' }} placeholder="Search by name, role, or branch..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
        </div>
        <div style={{ display: 'flex', gap: 'var(--spacing-2)', flexWrap: 'wrap' }}>
          {uniqueRoles.map(role => {
            const active = roleFilter === role;
            const color = role !== 'All' ? ROLE_COLORS[role] : undefined;
            return (
              <button
                key={role}
                onClick={() => setRoleFilter(role)}
                style={{
                  padding: 'var(--spacing-1) var(--spacing-3)',
                  borderRadius: 'var(--radius-full)',
                  border: `1.5px solid ${active ? (color ?? 'var(--color-primary)') : 'var(--color-surface-container-high)'}`,
                  backgroundColor: active ? (color ?? 'var(--color-primary)') : 'var(--color-surface)',
                  color: active ? '#fff' : 'var(--color-on-surface)',
                  cursor: 'pointer', fontSize: '0.8125rem',
                  fontWeight: active ? 600 : 400, transition: 'all 0.15s',
                }}
              >
                {role}
              </button>
            );
          })}
        </div>
      </div>

      {/* Staff Grid */}
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: 'var(--spacing-1)' }}>
        {isLoading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: 'var(--spacing-4)',
          }}>
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length > 0 ? (
          <>
            {/* Summary table header bar */}
            <div style={{
              backgroundColor: 'var(--color-surface-container-lowest)',
              borderRadius: 'var(--radius-md)',
              padding: 'var(--spacing-3) var(--spacing-4)',
              marginBottom: 'var(--spacing-4)',
              display: 'flex', gap: 'var(--spacing-6)', fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)',
            }}>
              <span>{filtered.length} staff member{filtered.length !== 1 ? 's' : ''}</span>
              <span>·</span>
              <span>{filtered.filter(s => s.status === 'Active').length} active</span>
              <span>·</span>
              <span>{filtered.filter(s => s.status === 'On Leave').length} on leave</span>
              {/* Availability strips */}
              <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
                {filtered.slice(0, 4).map(s => <AvailabilityStrip key={s.id} member={s} />)}
              </div>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: 'var(--spacing-4)',
            }}>
              {filtered.map(member => (
                <StaffCard
                  key={member.id}
                  member={member}
                  onClick={() => navigate(`/staff/${member.id}`)}
                />
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            icon={Users}
            title={searchQuery ? 'No staff found' : 'No staff members yet'}
            description={searchQuery ? `No results for "${searchQuery}".` : 'Add your first team member to get started.'}
            action={!searchQuery ? <Button variant="primary" onClick={() => setDrawerOpen(true)}><Plus size={16} /> Add Staff Member</Button> : undefined}
          />
        )}
      </div>

      <StaffFormDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSubmit={() => setDrawerOpen(false)}
      />
    </div>
  );
}
