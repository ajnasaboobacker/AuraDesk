
import { useState } from 'react';
import { Download, Calendar, Filter, ChevronDown, DollarSign, Users, CalendarCheck, UserMinus } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { REVENUE_DATA, SERVICE_METRICS, STAFF_SCOREBOARD, RETENTION_DATA, DASHBOARD_STATS } from './mockData';
import { KpiCard, RevenueTrendChart, ServicePerformance, StaffExcellence, ClientInsights } from './components';

export default function ReportsPage() {
  const [dateRange] = useState('Last 30 Days');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)', paddingBottom: 'var(--spacing-8)' }}>
      {/* Header & Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 'var(--spacing-4)' }}>
        <div>
          <h1 className="headline-sm" style={{ margin: 0 }}>Business Intelligence</h1>
          <p style={{ color: 'var(--color-on-surface-variant)', margin: 0, fontSize: '0.875rem' }}>
            Executive overview of salon performance and growth metrics.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 'var(--spacing-2)', 
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-surface-container-high)',
            padding: '4px 12px',
            borderRadius: 'var(--radius-lg)',
            cursor: 'pointer'
          }}>
            <Calendar size={16} style={{ color: 'var(--color-primary)' }} />
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{dateRange}</span>
            <ChevronDown size={14} style={{ opacity: 0.5 }} />
          </div>
          
          <Button variant="secondary" size="sm">
            <Filter size={16} /> Filters
          </Button>
          
          <Button variant="primary" size="sm" style={{ gap: '8px' }}>
            <Download size={16} /> Export Report
          </Button>
        </div>
      </div>

      {/* KPI Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: 'var(--spacing-4)',
        '@media (max-width: 1200px)': { gridTemplateColumns: 'repeat(2, 1fr)' }
      } as any}>
        <KpiCard 
          label="Total Revenue" 
          value={`$${DASHBOARD_STATS.totalRevenue.toLocaleString()}`} 
          trend={DASHBOARD_STATS.revenueTrend} 
          icon={DollarSign}
          description="Net sales including tax & tips"
          color="var(--color-primary)" 
        />
        <KpiCard 
          label="Appointments" 
          value={DASHBOARD_STATS.totalAppointments} 
          trend={DASHBOARD_STATS.appointmentTrend} 
          icon={CalendarCheck}
          description="Completed salon bookings"
          color="#6366F1" 
        />
        <KpiCard 
          label="Average Ticket" 
          value={`$${DASHBOARD_STATS.avgTicket.toFixed(2)}`} 
          trend={2.4} 
          icon={Users}
          description="Revenue per client visit"
          color="#10B981" 
        />
        <KpiCard 
          label="No-Show Rate" 
          value={DASHBOARD_STATS.noShowRate} 
          suffix="%" 
          trend={-1.2} 
          icon={UserMinus}
          description="Revenue loss opportunity"
          color="var(--color-danger)" 
        />
      </div>

      {/* Primary Analytics Section */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '2fr 1fr', 
        gap: 'var(--spacing-6)',
        '@media (max-width: 1024px)': { gridTemplateColumns: '1fr' }
      } as any}>
        <RevenueTrendChart data={REVENUE_DATA} />
        <ClientInsights stats={RETENTION_DATA} />
      </div>

      {/* Secondary Analytics Section */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 2fr', 
        gap: 'var(--spacing-6)',
        '@media (max-width: 1024px)': { gridTemplateColumns: '1fr' }
      } as any}>
        <ServicePerformance data={SERVICE_METRICS} />
        <StaffExcellence data={STAFF_SCOREBOARD} />
      </div>

      {/* Summary Footer Placeholder */}
      <div style={{ 
        backgroundColor: 'var(--color-surface-container-low)', 
        padding: 'var(--spacing-6)', 
        borderRadius: 'var(--radius-xl)',
        border: '1px dashed var(--color-surface-container-highest)',
        textAlign: 'center',
        paddingTop: 'var(--spacing-12)',
        paddingBottom: 'var(--spacing-12)'
      }}>
        <p style={{ color: 'var(--color-on-surface-variant)', margin: 0, fontSize: '0.875rem' }}>
          Additional data points like product inventory trends and marketing ROI could go here.
        </p>
      </div>
    </div>
  );
}
