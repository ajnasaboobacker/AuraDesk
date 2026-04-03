import { useState } from 'react';
import { MessageSquare, Users, Calendar, ArrowUpRight, Plus, Filter, LayoutGrid } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { Tabs } from '../../components/ui/Tabs';
import { ReminderCard, TemplateCard, CommunicationDrawer } from './components';
import { MOCK_MARKETING_REMINDERS, MOCK_COMMUNICATION_TEMPLATES } from './mockData';
import type { MarketingReminder } from './types';

export default function MarketingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReminder, setSelectedReminder] = useState<MarketingReminder | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const stats = [
    { label: 'Pending Reminders', value: '12', icon: <Calendar size={20} />, trend: '+3 now', color: 'var(--warning-base)' },
    { label: 'Sent Today', value: '45', icon: <MessageSquare size={20} />, trend: '89% delivered', color: 'var(--success-base)' },
    { label: 'Upcoming Birthdays', value: '5', icon: <Users size={20} />, trend: 'Next 7 days', color: 'var(--primary-base)' },
    { label: 'Campaign Reach', value: '1,240', icon: <LayoutGrid size={20} />, trend: '+12% month', color: 'var(--secondary-base)' },
  ];

  const handleAction = (reminder: MarketingReminder) => {
    setSelectedReminder(reminder);
    setIsDrawerOpen(true);
  };

  const filteredReminders = MOCK_MARKETING_REMINDERS.filter(r => 
    r.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tabs = [
    {
      id: 'reminders',
      label: 'Active Reminders',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--spacing-5)', marginTop: 'var(--spacing-6)' }}>
          {filteredReminders.map(reminder => (
            <ReminderCard 
              key={reminder.id} 
              reminder={reminder} 
              onAction={handleAction} 
            />
          ))}
          {filteredReminders.length === 0 && (
            <div style={{ gridColumn: '1 / -1', padding: 'var(--spacing-12)', textAlign: 'center', color: 'var(--text-tertiary)' }}>
              No reminders found matching your search.
            </div>
          )}
        </div>
      )
    },
    {
      id: 'templates',
      label: 'Message Templates',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--spacing-5)', marginTop: 'var(--spacing-6)' }}>
          {MOCK_COMMUNICATION_TEMPLATES.map(template => (
            <TemplateCard 
              key={template.id} 
              template={template} 
              onUse={(tpl) => console.log('Using template', tpl.name)}
            />
          ))}
          <Card style={{ 
            border: '2px dashed var(--border-light)', 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: 'var(--spacing-3)',
            padding: 'var(--spacing-8)',
            cursor: 'pointer',
            backgroundColor: 'transparent'
          }}>
            <div style={{ 
              width: '48px', 
              height: '48px', 
              borderRadius: '50%', 
              backgroundColor: 'rgba(255,255,255,0.03)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-tertiary)'
            }}>
              <Plus size={24} />
            </div>
            <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>Add New Template</span>
          </Card>
        </div>
      )
    }
  ];

  return (
    <div style={{ padding: 'var(--spacing-8)', maxWidth: '1600px', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 'var(--spacing-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-3xl)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
            Marketing & Reminders
          </h1>
          <p style={{ color: 'var(--text-tertiary)', marginTop: 'var(--spacing-1)' }}>
            Client communications, reminders, and service follow-ups.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
          <Button variant="tertiary">
            <LayoutGrid size={18} style={{ marginRight: 'var(--spacing-2)' }} />
            Campaigns
          </Button>
          <Button variant="primary">
            <Plus size={18} style={{ marginRight: 'var(--spacing-2)' }} />
            New Reminder
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--spacing-5)', marginBottom: 'var(--spacing-8)' }}>
        {stats.map((stat, i) => (
          <Card key={i} style={{ padding: 'var(--spacing-5)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ 
                padding: 'var(--spacing-2)', 
                borderRadius: 'var(--radius-md)', 
                backgroundColor: 'rgba(255,255,255,0.03)',
                color: stat.color 
              }}>
                {stat.icon}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-xs)', color: 'var(--success-base)' }}>
                {stat.trend}
                <ArrowUpRight size={12} />
              </div>
            </div>
            <div style={{ marginTop: 'var(--spacing-4)' }}>
              <h3 style={{ fontSize: 'var(--font-2xl)', fontWeight: 700, color: 'var(--text-primary)' }}>{stat.value}</h3>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginTop: '4px' }}>{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Area */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ flex: 1, maxWidth: '400px' }}>
            <Input 
              placeholder="Search clients or reminder type..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
            <Button variant="ghost">
              <Filter size={18} style={{ marginRight: 'var(--spacing-2)' }} />
              Filter
            </Button>
          </div>
        </div>

        <Tabs 
          tabs={tabs} 
          defaultTab="reminders"
        />
      </div>

      <CommunicationDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        reminder={selectedReminder}
      />
    </div>
  );
}
