import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, Calendar, Star, TrendingUp, Award, Edit2, UserX, CheckCircle } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Tabs } from '../../components/ui/Tabs';
import { MOCK_STAFF, ROLE_COLORS } from './mockData';
import { StaffFormDrawer } from './components/StaffFormDrawer';
import type { StaffMember } from './types';

// Map service IDs to readable names (matches services mockData)
const SERVICE_NAMES: Record<string, string> = {
  'svc-1': "Women's Haircut & Blowdry",
  'svc-2': 'Full Balayage',
  'svc-3': 'Root Touch-Up',
  'svc-4': "Men's Haircut",
  'svc-5': 'Gel Manicure',
  'svc-6': 'Gel Pedicure',
  'svc-7': 'Acrylic Full Set',
  'svc-8': 'Hydrating Facial',
  'svc-9': 'Chemical Peel',
  'svc-10': 'Aromatherapy Body Wrap',
  'svc-11': 'Swedish Massage (60 min)',
  'svc-12': 'Deep Tissue Massage (90 min)',
  'svc-13': 'Bridal Hair & Makeup Trial',
};

const getStatusVariant = (status: StaffMember['status']) => {
  switch (status) {
    case 'Active': return 'success';
    case 'On Leave': return 'warning';
    case 'Inactive': return 'neutral';
  }
};

const StatCard = ({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color?: string }) => (
  <div style={{
    backgroundColor: 'var(--color-surface-container-lowest)',
    borderRadius: 'var(--radius-md)',
    padding: 'var(--spacing-4)',
    display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)',
  }}>
    <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', fontWeight: 500 }}>{label}</div>
    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: color ?? 'var(--color-on-surface)' }}>{value}</div>
    {sub && <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{sub}</div>}
  </div>
);

// ── Overview tab ─────────────────────────────────────────────────────────────
const OverviewTab = ({ member, leaveDays }: { member: StaffMember; leaveDays: StaffMember['leaveDays'] }) => {
  const completionRate = Math.round((member.metrics.completedBookings / member.metrics.totalBookings) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
      {/* Performance cards */}
      <div>
        <div style={{ fontWeight: 600, marginBottom: 'var(--spacing-3)', fontSize: '0.9375rem' }}>Performance Overview</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 'var(--spacing-3)' }}>
          <StatCard label="Avg Rating" value={`★ ${member.metrics.avgRating.toFixed(1)}`} sub="out of 5.0" color="var(--color-primary)" />
          <StatCard label="Total Bookings" value={member.metrics.totalBookings} sub={`${member.metrics.completedBookings} completed`} />
          <StatCard label="Completion Rate" value={`${completionRate}%`} sub={`${member.metrics.cancelledBookings} cancelled`} color={completionRate > 90 ? '#22c55e' : undefined} />
          <StatCard label="Return Rate" value={`${member.metrics.returnClientRate}%`} sub="of clients return" color={member.metrics.returnClientRate > 80 ? '#22c55e' : undefined} />
          <StatCard label="Total Revenue" value={`$${member.metrics.totalRevenue.toLocaleString()}`} sub={`${member.commissionRate}% commission`} />
          <StatCard label="Commission Earned" value={`$${Math.round(member.metrics.totalRevenue * member.commissionRate / 100).toLocaleString()}`} sub="lifetime total" color="var(--color-primary)" />
        </div>
      </div>

      {/* Leave Management */}
      <div>
        <div style={{ fontWeight: 600, marginBottom: 'var(--spacing-3)', fontSize: '0.9375rem' }}>Leave History & Upcoming</div>
        {leaveDays.length === 0 ? (
          <div style={{ padding: 'var(--spacing-4)', textAlign: 'center', backgroundColor: 'var(--color-surface-container-lowest)', borderRadius: 'var(--radius-md)', color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>
            No leave records found.
          </div>
        ) : (
          <div style={{ backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-surface-container-high)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--color-surface-container-low)', textAlign: 'left' }}>
                  <th style={{ padding: 'var(--spacing-3) var(--spacing-4)', fontWeight: 600 }}>Date</th>
                  <th style={{ padding: 'var(--spacing-3) var(--spacing-4)', fontWeight: 600 }}>Type</th>
                  <th style={{ padding: 'var(--spacing-3) var(--spacing-4)', fontWeight: 600 }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {leaveDays.map(leave => (
                  <tr key={leave.id} style={{ borderTop: '1px solid var(--color-surface-container-high)' }}>
                    <td style={{ padding: 'var(--spacing-3) var(--spacing-4)' }}>
                      {leave.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td style={{ padding: 'var(--spacing-3) var(--spacing-4)' }}>{leave.reason}</td>
                    <td style={{ padding: 'var(--spacing-3) var(--spacing-4)' }}>
                      <Badge variant={leave.date > new Date() ? 'warning' : 'neutral'}>
                        {leave.date > new Date() ? 'Upcoming' : 'Completed'}
                      </Badge>
                    </td>
                  </tr>
                ) )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// ── Schedule tab ──────────────────────────────────────────────────────────────
const ScheduleTab = ({ member, onMarkLeave }: { member: StaffMember; onMarkLeave: (date: string, reason: string) => void }) => {
  const [leaveDate, setLeaveDate] = useState('');
  const [leaveReason, setLeaveReason] = useState('Annual Leave');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 'var(--spacing-3)', fontSize: '0.9375rem' }}>Weekly Schedule</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
          {member.workingHours.map(slot => (
            <div key={slot.day} style={{
              display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)',
              padding: 'var(--spacing-3) var(--spacing-4)',
              backgroundColor: slot.isWorking ? 'var(--color-surface-container-lowest)' : 'transparent',
              borderRadius: 'var(--radius-md)',
              border: `1px solid ${slot.isWorking ? 'var(--color-surface-container-high)' : 'transparent'}`,
              opacity: slot.isWorking ? 1 : 0.5,
            }}>
              <div style={{
                width: 48, fontWeight: 600, fontSize: '0.875rem',
                color: slot.isWorking ? 'var(--color-on-surface)' : 'var(--color-on-surface-variant)',
              }}>{slot.day}</div>
              {slot.isWorking ? (
                <>
                  <div style={{
                    flex: 1, height: 6, borderRadius: 3,
                    backgroundColor: member.color + '33',
                    position: 'relative', overflow: 'hidden',
                  }}>
                    <div style={{
                      position: 'absolute', inset: 0,
                      backgroundColor: member.color,
                      borderRadius: 3, width: '75%', left: '10%',
                    }} />
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)', minWidth: 120, textAlign: 'right' }}>
                    {slot.start} – {slot.end}
                  </div>
                </>
              ) : (
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)', fontStyle: 'italic' }}>Day off</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Add leave section */}
      <div>
        <div style={{ fontWeight: 600, marginBottom: 'var(--spacing-3)', fontSize: '0.9375rem' }}>Mark Leave / Off Day</div>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr auto',
          gap: 'var(--spacing-3)', alignItems: 'end',
          padding: 'var(--spacing-4)',
          backgroundColor: 'var(--color-surface-container-lowest)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--color-surface-container-high)',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>Date</label>
            <input type="date" className="ui-input" value={leaveDate} onChange={e => setLeaveDate(e.target.value)} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
            <label style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--color-on-surface-variant)' }}>Reason</label>
            <select className="ui-input" value={leaveReason} onChange={e => setLeaveReason(e.target.value)}>
              <option>Annual Leave</option>
              <option>Medical Leave</option>
              <option>Personal Leave</option>
              <option>Training</option>
              <option>Other</option>
            </select>
          </div>
          <Button variant="secondary" onClick={() => { if (leaveDate) { onMarkLeave(leaveDate, leaveReason); setLeaveDate(''); } }}>
            Mark Off
          </Button>
        </div>
      </div>
    </div>
  );
};

// ── Services tab ─────────────────────────────────────────────────────────────
const ServicesTab = ({ member }: { member: StaffMember }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-3)' }}>
        <div style={{ fontWeight: 600, fontSize: '0.9375rem' }}>
          Assigned Services
          <span style={{
            marginLeft: 'var(--spacing-2)', fontSize: '0.75rem', fontWeight: 400,
            color: 'var(--color-on-surface-variant)',
            backgroundColor: 'var(--color-surface-container-highest)',
            padding: '2px 8px', borderRadius: 'var(--radius-full)',
          }}>
            {member.serviceIds.length}
          </span>
        </div>
        <Button variant="secondary" size="sm">Manage Services</Button>
      </div>

      {member.serviceIds.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: 'var(--spacing-8)',
          color: 'var(--color-on-surface-variant)',
          backgroundColor: 'var(--color-surface-container-lowest)',
          borderRadius: 'var(--radius-lg)',
          border: '1px dashed var(--color-surface-container-high)',
        }}>
          <Award size={32} style={{ marginBottom: 'var(--spacing-2)', opacity: 0.4 }} />
          <p style={{ margin: 0, fontSize: '0.875rem' }}>No services assigned yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
          {member.serviceIds.map(id => (
            <div key={id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: 'var(--spacing-3) var(--spacing-4)',
              backgroundColor: 'var(--color-surface-container-lowest)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-surface-container-high)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
                <CheckCircle size={15} style={{ color: member.color }} />
                <span style={{ fontWeight: 500, fontSize: '0.875rem' }}>
                  {SERVICE_NAMES[id] ?? id}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>

    <div>
      <div style={{ fontWeight: 600, marginBottom: 'var(--spacing-3)', fontSize: '0.9375rem' }}>Skills & Specialties</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-2)' }}>
        {member.specialties.map(sp => (
          <span key={sp} style={{
            padding: 'var(--spacing-2) var(--spacing-4)',
            backgroundColor: member.color + '22',
            border: `1px solid ${member.color}44`,
            color: member.color,
            borderRadius: 'var(--radius-full)',
            fontSize: '0.8125rem', fontWeight: 500,
          }}>{sp}</span>
        ))}
      </div>
    </div>
  </div>
);

// ─── Main Profile Page ────────────────────────────────────────────────────────
export default function StaffProfilePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [editOpen, setEditOpen] = useState(false);

  const foundMember = MOCK_STAFF.find(s => s.id === id);
  const [leaveDays, setLeaveDays] = useState(foundMember?.leaveDays || []);

  if (!foundMember) return (
    <div style={{ padding: 'var(--spacing-8)', textAlign: 'center' }}>
      <p>Staff member not found.</p>
      <Button variant="ghost" onClick={() => navigate('/staff')}>← Back to Staff</Button>
    </div>
  );

  const member = foundMember;
  const joined = member.joinedDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
  const yearsText = (() => {
    const ms = Date.now() - member.joinedDate.getTime();
    const years = Math.floor(ms / (365.25 * 24 * 3600 * 1000));
    if (years === 0) return 'New hire';
    return `${years} yr${years !== 1 ? 's' : ''} with salon`;
  })();

  const handleMarkLeave = (dateStr: string, reason: string) => {
    const newLeave = {
      id: `lv-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date(dateStr),
      reason,
      status: 'Upcoming' as const,
    };
    setLeaveDays(prev => [newLeave, ...prev].sort((a, b) => b.date.getTime() - a.date.getTime()));
  };

  const tabsData = [
    { id: 'Overview', label: 'Overview', content: <OverviewTab member={member} leaveDays={leaveDays} /> },
    { id: 'Schedule', label: 'Schedule', content: <ScheduleTab member={member} onMarkLeave={handleMarkLeave} /> },
    { id: 'Services', label: 'Services', content: <ServicesTab member={member} /> },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-6)' }}>
      {/* Back navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={() => navigate('/staff')}
          style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}
        >
          <ArrowLeft size={16} /> Back to Staff
        </button>
        <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
          <Button variant="secondary" onClick={() => setEditOpen(true)}>
            <Edit2 size={15} /> Edit Profile
          </Button>
          <Button variant="ghost">
            <UserX size={15} />
          </Button>
        </div>
      </div>

      {/* Profile Layout */}
      <div style={{ display: 'flex', gap: 'var(--spacing-6)', flex: 1, overflow: 'hidden' }}>
        {/* Sidebar */}
        <div style={{
          width: 270, flexShrink: 0, display: 'flex', flexDirection: 'column',
          gap: 'var(--spacing-4)', overflowY: 'auto',
        }}>
          {/* Avatar + name card */}
          <div style={{
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-surface-container-high)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-5)',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            gap: 'var(--spacing-3)', textAlign: 'center',
          }}>
            {/* Avatar */}
            {member.avatar ? (
              <img src={member.avatar} alt="" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: `3px solid ${member.color}` }} />
            ) : (
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                backgroundColor: member.color + '22', border: `3px solid ${member.color}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.75rem', fontWeight: 700, color: member.color,
              }}>
                {member.firstName[0]}{member.lastName[0]}
              </div>
            )}
            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '1.125rem', fontWeight: 600 }}>
                {member.firstName} {member.lastName}
              </div>
              <div style={{
                display: 'inline-block', marginTop: 4, padding: '2px 10px',
                fontSize: '0.75rem', fontWeight: 600, borderRadius: 'var(--radius-full)',
                backgroundColor: (ROLE_COLORS[member.role] ?? '#888') + '22',
                color: ROLE_COLORS[member.role] ?? '#888',
              }}>
                {member.role}
              </div>
            </div>
            <Badge variant={getStatusVariant(member.status)}>{member.status}</Badge>
          </div>

          {/* Contact */}
          <div style={{
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-surface-container-high)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-5)',
            display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)',
          }}>
            <div style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)', marginBottom: 4 }}>Contact</div>
            {[
              { icon: Phone, value: member.phone },
              { icon: Mail, value: member.email },
            ].map(({ icon: Icon, value }) => (
              <div key={value} style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', fontSize: '0.875rem' }}>
                <Icon size={15} style={{ color: 'var(--color-on-surface-variant)', flexShrink: 0 }} />
                <span style={{ color: 'var(--color-on-surface)', wordBreak: 'break-all' }}>{value}</span>
              </div>
            ))}
          </div>

          {/* Detailed Stats */}
          <div style={{
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-surface-container-high)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-5)',
            display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)',
          }}>
            <div style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)', marginBottom: 4 }}>Employment</div>
            {[
              { icon: TrendingUp, label: 'Branch', value: member.branch },
              { icon: Calendar, label: 'Joined', value: `${joined} · ${yearsText}` },
              { icon: Star, label: 'Rating', value: `★ ${member.metrics.avgRating.toFixed(1)} / 5.0` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'flex-start', fontSize: '0.875rem' }}>
                <Icon size={15} style={{ color: 'var(--color-on-surface-variant)', flexShrink: 0, marginTop: 3 }} />
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{label}</div>
                  <div style={{ fontWeight: 500 }}>{value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Commission Structure */}
          <div style={{
            backgroundColor: 'var(--color-surface-container-lowest)',
            border: '1px solid var(--color-surface-container-high)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-5)',
            display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--color-on-surface-variant)' }}>Commission</div>
              <Badge variant="neutral" style={{ fontSize: '10px' }}>Tier 1</Badge>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: 'var(--color-on-surface-variant)' }}>Services</span>
                <span style={{ fontWeight: 600 }}>{member.commissionRate}%</span>
              </div>
              <div style={{ width: '100%', height: 4, backgroundColor: 'var(--color-surface-container-high)', borderRadius: 2 }}>
                <div style={{ width: `${member.commissionRate}%`, height: '100%', backgroundColor: 'var(--color-primary)', borderRadius: 2 }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginTop: 4 }}>
                <span style={{ color: 'var(--color-on-surface-variant)' }}>Retail Products</span>
                <span style={{ fontWeight: 600 }}>10%</span>
              </div>
              <div style={{ width: '100%', height: 4, backgroundColor: 'var(--color-surface-container-high)', borderRadius: 2 }}>
                <div style={{ width: '10%', height: '100%', backgroundColor: 'var(--color-primary)', borderRadius: 2 }} />
              </div>
            </div>
          </div>

          {/* Bio */}
          {member.bio && (
            <div style={{
              backgroundColor: 'var(--color-surface)',
              border: '1px solid var(--color-surface-container-high)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--spacing-5)',
            }}>
              <div style={{ fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-3)' }}>About</div>
              <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', lineHeight: 1.6 }}>{member.bio}</p>
            </div>
          )}
        </div>

        {/* Main content: Tabs */}
        <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <Tabs tabs={tabsData} defaultTab="Overview" />
        </div>
      </div>

      <StaffFormDrawer
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        staff={member}
        onSubmit={() => setEditOpen(false)}
      />
    </div>
  );
}
