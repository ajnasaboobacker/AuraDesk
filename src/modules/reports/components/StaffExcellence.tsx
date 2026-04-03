
import { User, Star, TrendingUp } from 'lucide-react';
import type { StaffPerformance } from '../types';

interface StaffExcellenceProps {
  data: StaffPerformance[];
}

export function StaffExcellence({ data }: StaffExcellenceProps) {
  return (
    <div style={{
      backgroundColor: 'var(--color-surface)',
      border: '1px solid var(--color-surface-container-high)',
      padding: 'var(--spacing-6)',
      borderRadius: 'var(--radius-xl)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-4)',
      gridColumn: 'span 2'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600 }}>Staff Performance Excellence</h3>
        <div style={{ display: 'flex', gap: 'var(--spacing-2)', fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>
          <TrendingUp size={14} /> Top 5 Performers
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr style={{ color: 'var(--color-on-surface-variant)', textAlign: 'left', borderBottom: '1px solid var(--color-surface-container-high)' }}>
              <th style={{ padding: 'var(--spacing-3) 0', fontWeight: 600 }}>Staff Member</th>
              <th style={{ padding: 'var(--spacing-3) 0', fontWeight: 600 }}>Revenue</th>
              <th style={{ padding: 'var(--spacing-3) 0', fontWeight: 600 }}>Occupancy</th>
              <th style={{ padding: 'var(--spacing-3) 0', fontWeight: 600 }}>Clients</th>
              <th style={{ padding: 'var(--spacing-3) 0', fontWeight: 600, textAlign: 'right' }}>Rating</th>
            </tr>
          </thead>
          <tbody>
            {data.map((staff) => (
              <tr key={staff.id} style={{ borderBottom: '1px solid var(--color-surface-container-high)' }}>
                <td style={{ padding: 'var(--spacing-4) 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: 'var(--color-surface-container-high)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--color-surface-container-highest)' }}>
                      <User size={16} style={{ opacity: 0.7 }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{staff.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{staff.role}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: 'var(--spacing-4) 0', fontWeight: 600 }}>${staff.revenue.toLocaleString()}</td>
                <td style={{ padding: 'var(--spacing-4) 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ flex: 1, height: 6, backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 3, maxWidth: 60 }}>
                      <div style={{
                        height: '100%',
                        backgroundColor: staff.occupancy > 80 ? 'var(--color-success)' : 'var(--color-primary)',
                        width: `${staff.occupancy}%`,
                        borderRadius: 3
                      }} />
                    </div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{staff.occupancy}%</span>
                  </div>
                </td>
                <td style={{ padding: 'var(--spacing-4) 0', color: 'var(--color-on-surface-variant)' }}>{staff.clients}</td>
                <td style={{ padding: 'var(--spacing-4) 0', textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px', fontWeight: 600 }}>
                    <Star size={14} style={{ color: '#D4AF37' }} fill="#D4AF37" />
                    {staff.rating}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
