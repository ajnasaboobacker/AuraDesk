
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { ServiceMetric } from '../types';

interface ServicePerformanceProps {
  data: ServiceMetric[];
}

const COLORS = ['#D4AF37', '#8B0000', '#2E4053', '#28B463', '#8E44AD'];

export function ServicePerformance({ data }: ServicePerformanceProps) {
  return (
    <div style={{
      backgroundColor: 'var(--color-surface)',
      border: '1px solid var(--color-surface-container-high)',
      padding: 'var(--spacing-6)',
      borderRadius: 'var(--radius-xl)',
      height: 400,
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-4)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: 600 }}>Service Revenue Breakdown</h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>By Department</span>
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis type="number" hide />
            <YAxis
              dataKey="name"
              type="category"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--color-on-surface)', fontSize: 12, fontWeight: 500 }}
              width={100}
            />
            <Tooltip
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
              contentStyle={{
                backgroundColor: 'var(--color-surface-container-high)',
                border: '1px solid var(--color-surface-container-highest)',
                borderRadius: 'var(--radius-md)',
                color: 'var(--color-on-surface)',
                fontSize: '0.8125rem'
              }}
            />
            <Bar
              dataKey="revenue"
              radius={[0, 4, 4, 0]}
              barSize={24}
              animationDuration={1500}
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 'var(--spacing-2)',
        marginTop: 'auto',
        paddingTop: 'var(--spacing-4)',
        borderTop: '1px solid var(--color-surface-container-high)'
      }}>
        {data.slice(0, 3).map((item, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--color-on-surface-variant)', textTransform: 'uppercase' }}>{item.name}</span>
            <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>${(item.revenue / 1000).toFixed(1)}k</span>
            <span style={{ fontSize: '0.7rem', color: item.growth > 0 ? 'var(--color-success)' : 'var(--color-danger)' }}>
              {item.growth > 0 ? '+' : ''}{item.growth}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
