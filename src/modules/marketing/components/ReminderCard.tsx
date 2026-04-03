import { Calendar, MessageSquare, Phone, Mail, Award, Cake, CheckCircle, Clock } from 'lucide-react';
import type { MarketingReminder } from '../types';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';

interface ReminderCardProps {
  reminder: MarketingReminder;
  onAction: (reminder: MarketingReminder) => void;
}

export default function ReminderCard({ reminder, onAction }: ReminderCardProps) {
  const getTypeIcon = () => {
    switch (reminder.type) {
      case 'Appt_Reminder': return <Calendar size={18} />;
      case 'Birthday': return <Cake size={18} />;
      case 'Follow_up': return <MessageSquare size={18} />;
      case 'Renewal': return <Award size={18} />;
      case 'Review_Request': return <CheckCircle size={18} />;
      default: return <Clock size={18} />;
    }
  };

  const getTypeLabel = () => {
    switch (reminder.type) {
      case 'Appt_Reminder': return 'Appointment';
      case 'Birthday': return 'Birthday Greeting';
      case 'Follow_up': return 'Service Follow-up';
      case 'Renewal': return 'Membership';
      case 'Review_Request': return 'Review Request';
      default: return 'Reminder';
    }
  };

  const getChannelIcon = () => {
    switch (reminder.preferredChannel) {
      case 'WhatsApp': return <MessageSquare size={14} />;
      case 'SMS': return <Phone size={14} />;
      case 'Email': return <Mail size={14} />;
      default: return null;
    }
  };

  const getStatusVariant = (status: string): 'success' | 'warning' | 'danger' | 'neutral' => {
    switch (status) {
      case 'Sent': return 'success';
      case 'Scheduled': return 'neutral';
      case 'Pending': return 'warning';
      case 'Dismissed': return 'danger';
      default: return 'neutral';
    }
  };

  return (
    <Card style={{ padding: 'var(--spacing-5)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'center' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--bg-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary-base)'
          }}>
            {getTypeIcon()}
          </div>
          <div>
            <h4 style={{ fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>
              {reminder.clientName}
            </h4>
            <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
              {getTypeLabel()} {reminder.serviceName ? `• ${reminder.serviceName}` : ''}
            </p>
          </div>
        </div>
        <Badge variant={getStatusVariant(reminder.status)}>
          {reminder.status}
        </Badge>
      </div>

      <div style={{
        padding: 'var(--spacing-3)',
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: 'var(--radius-sm)',
        fontSize: 'var(--font-sm)',
        color: 'var(--text-secondary)',
        lineHeight: 1.5,
        borderLeft: '2px solid var(--primary-base)'
      }}>
        "{reminder.messagePreview}"
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-1)', color: 'var(--text-tertiary)', fontSize: 'var(--font-xs)' }}>
          {getChannelIcon()}
          <span>{reminder.preferredChannel}</span>
        </div>
        <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
          <Button variant="ghost" size="sm">Dismiss</Button>
          <Button variant="primary" size="sm" onClick={() => onAction(reminder)}>
            Send Now
          </Button>
        </div>
      </div>
    </Card>
  );
}
