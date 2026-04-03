
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { RetentionStats } from '../types';

interface ClientInsightsProps {
  stats: RetentionStats;
}

const COLORS = ['var(--color-primary)', 'var(--color-surface-container-highest)'];

export function ClientInsights({ stats }: ClientInsightsProps) {
  const data = [
    { name: 'Returning', value: stats.returningClients },
    { name: 'New', value: stats.newClients },
  ];

  return (
    <div style={{
      backgroundColor: 'var(--color-surface)',
      border: '1px solid var(--color-surface-container-high)',
      padding: 'var(--spacing-6)',
      borderRadius: 'var(--radius-xl)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-4)',
    }}>
      <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600 }}>Client Retention Insights</h3>

      <div style={{ position: 'relative', height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              animationDuration={1500}
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--color-surface-container-high)',
                border: '1px solid var(--color-surface-container-highest)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--color-on-surface)',
                fontSize: '0.8125rem'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stats.retentionRate}%</div>
          <div style={{ fontSize: '0.625rem', color: 'var(--color-on-surface-variant)', textTransform: 'uppercase' }}>Retention</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'var(--color-primary)' }} />
            <span style={{ fontSize: '0.8125rem' }}>Returning Clients</span>
          </div>
          <span style={{ fontWeight: 600 }}>{stats.returningClients}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: 'var(--color-surface-container-highest)' }} />
            <span style={{ fontSize: '0.8125rem' }}>New Clients</span>
          </div>
          <span style={{ fontWeight: 600 }}>{stats.newClients}</span>
        </div>
        <div style={{
          marginTop: 'var(--spacing-2)',
          padding: 'var(--spacing-3)',
          backgroundColor: 'rgba(239, 68, 68, 0.05)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid rgba(239, 68, 68, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline'
        }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-danger)' }}>CHURN RATE</span>
          <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-danger)' }}>{stats.churnRate}%</span>
        </div>
      </div>
    </div>
  );
}
