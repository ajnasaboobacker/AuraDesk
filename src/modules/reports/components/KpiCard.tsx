
import { TrendingUp, TrendingDown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface KpiCardProps {
  label: string;
  value: string | number;
  trend?: number;
  icon?: LucideIcon;
  suffix?: string;
  description?: string;
  color?: string;
}

export function KpiCard({ label, value, trend, icon: Icon, suffix, description, color }: KpiCardProps) {
  const isPositive = trend && trend > 0;

  return (
    <div style={{
      backgroundColor: 'var(--color-surface)',
      border: '1px solid var(--color-surface-container-high)',
      padding: 'var(--spacing-6)',
      borderRadius: 'var(--radius-xl)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--spacing-2)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
    }}>
      {/* Decorative accent */}
      {color && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: color,
          opacity: 0.8
        }} />
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'var(--color-on-surface-variant)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          {label}
        </span>
        {Icon && <Icon size={18} style={{ color: color || 'var(--color-primary)', opacity: 0.8 }} />}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--spacing-2)' }}>
        <h3 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>
          {value}{suffix}
        </h3>
        {trend !== undefined && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: '0.75rem',
            fontWeight: 600,
            color: isPositive ? 'var(--color-success)' : 'var(--color-danger)',
            backgroundColor: isPositive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
            padding: '2px 8px',
            borderRadius: 'var(--radius-full)',
          }}>
            {isPositive ? <TrendingUp size={12} style={{ marginRight: 4 }} /> : <TrendingDown size={12} style={{ marginRight: 4 }} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>

      {description && (
        <p style={{
          fontSize: '0.8125rem',
          color: 'var(--color-on-surface-variant)',
          margin: 'var(--spacing-1) 0 0',
          lineHeight: 1.4
        }}>
          {description}
        </p>
      )}
    </div>
  );
}
