import { useState, useEffect } from 'react';
import { Send, Clock, MessageSquare, Phone, Mail } from 'lucide-react';
import type { MarketingReminder } from '../types';
import { Button } from '../../../components/ui/Button';
import { Drawer } from '../../../components/ui/Drawer';
import { MOCK_COMMUNICATION_TEMPLATES } from '../mockData';

interface CommunicationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  reminder: MarketingReminder | null;
}

export default function CommunicationDrawer({ isOpen, onClose, reminder }: CommunicationDrawerProps) {
  const [message, setMessage] = useState('');
  const [selectedChannel, setSelectedChannel] = useState<'WhatsApp' | 'SMS' | 'Email'>('WhatsApp');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');

  useEffect(() => {
    if (reminder) {
      setMessage(reminder.messagePreview);
      setSelectedChannel(reminder.preferredChannel);
    }
  }, [reminder]);

  const handleApplyTemplate = (templateId: string) => {
    setSelectedTemplateId(templateId);
    const template = MOCK_COMMUNICATION_TEMPLATES.find(t => t.id === templateId);
    if (template && reminder) {
      // Simple variable replacement
      let processed = template.content
        .replace('{{client_name}}', reminder.clientName)
        .replace('{{service_name}}', reminder.serviceName || 'your service')
        .replace('{{time}}', 'tomorrow at 10 AM'); // placeholder
      setMessage(processed);
      setSelectedChannel(template.channel);
    }
  };

  const handleSend = () => {
    console.log('Sending message to', reminder?.clientName, 'via', selectedChannel, ':', message);
    onClose();
  };

  return (
    <Drawer 
      isOpen={isOpen} 
      onClose={onClose} 
      title={reminder ? `Message: ${reminder.clientName}` : 'Send Preview'}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)', padding: 'var(--spacing-6)' }}>
        
        {/* Channel Selection */}
        <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
          {(['WhatsApp', 'SMS', 'Email'] as const).map((channel) => (
            <button
              key={channel}
              onClick={() => setSelectedChannel(channel)}
              style={{
                flex: 1,
                padding: 'var(--spacing-3)',
                borderRadius: 'var(--radius-md)',
                backgroundColor: selectedChannel === channel ? 'var(--bg-secondary)' : 'rgba(255,255,255,0.02)',
                border: selectedChannel === channel ? '1px solid var(--primary-base)' : '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 'var(--spacing-1)',
                color: selectedChannel === channel ? 'var(--primary-base)' : 'var(--text-tertiary)',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {channel === 'WhatsApp' && <MessageSquare size={18} />}
              {channel === 'SMS' && <Phone size={18} />}
              {channel === 'Email' && <Mail size={18} />}
              <span style={{ fontSize: 'var(--font-xs)', fontWeight: 500 }}>{channel}</span>
            </button>
          ))}
        </div>

        {/* Template Selector placeholder - using a simple select for now */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
          <label style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Use Template</label>
          <select 
            value={selectedTemplateId} 
            onChange={(e) => handleApplyTemplate(e.target.value)}
            style={{ 
              padding: 'var(--spacing-3)',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              color: 'var(--text-primary)',
              fontSize: 'var(--font-sm)'
            }}
          >
            <option value="">-- Clear Message --</option>
            {MOCK_COMMUNICATION_TEMPLATES.map(t => (
              <option key={t.id} value={t.id}>{t.name} ({t.channel})</option>
            ))}
          </select>
        </div>

        {/* Message Content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
          <label style={{ fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>Message Content</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            style={{
              padding: 'var(--spacing-4)',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              color: 'var(--text-primary)',
              fontSize: 'var(--font-sm)',
              minHeight: '160px',
              fontFamily: 'inherit',
              lineHeight: 1.5,
              resize: 'none'
            }}
          />
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 'var(--spacing-3)', marginTop: 'var(--spacing-4)' }}>
          <Button variant="ghost" style={{ flex: 1 }} onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" style={{ flex: 1 }} onClick={handleSend}>
            <Send size={16} style={{ marginRight: 'var(--spacing-2)' }} />
            Send Now
          </Button>
        </div>

        {/* Scheduling hint */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          gap: 'var(--spacing-2)',
          color: 'var(--text-tertiary)',
          fontSize: 'var(--font-xs)',
          marginTop: 'var(--spacing-2)'
        }}>
          <Clock size={12} />
          <span>Or schedule for later automated delivery</span>
        </div>
      </div>
    </Drawer>
  );
}
