import type { MarketingReminder, MarketingTemplate } from './types';

export const MOCK_MARKETING_REMINDERS: MarketingReminder[] = [
  {
    id: 'rem-1',
    clientId: 'c-1',
    clientName: 'Sophia Loren',
    type: 'Appt_Reminder',
    date: '2026-04-03T10:00:00Z',
    status: 'Pending',
    preferredChannel: 'WhatsApp',
    messagePreview: 'Hi Sophia, just a reminder for your Balayage appointment tomorrow at 10 AM.',
    serviceName: 'Balayage & Styling'
  },
  {
    id: 'rem-2',
    clientId: 'c-2',
    clientName: 'Emma Watson',
    type: 'Birthday',
    date: '2026-04-03T09:00:00Z',
    status: 'Pending',
    preferredChannel: 'SMS',
    messagePreview: 'Happy Birthday Emma! We have a special gift for you at the salon. 🎁',
  },
  {
    id: 'rem-3',
    clientId: 'c-3',
    clientName: 'Bella Hadid',
    type: 'Follow_up',
    date: '2026-04-02T16:00:00Z',
    status: 'Pending',
    preferredChannel: 'Email',
    messagePreview: 'Hi Bella, it\'s been 3 days since your Keratin treatment. How is your hair feeling?',
    serviceName: 'Keratin Treatment'
  },
  {
    id: 'rem-4',
    clientId: 'c-4',
    clientName: 'Gigi Hadid',
    type: 'Renewal',
    date: '2026-04-01T10:00:00Z',
    status: 'Scheduled',
    preferredChannel: 'WhatsApp',
    messagePreview: 'Your Gold Membership is expiring in 5 days. Renew now to keep your 15% discount!',
  },
  {
    id: 'rem-5',
    clientId: 'c-5',
    clientName: 'Zendaya Coleman',
    type: 'Review_Request',
    date: '2026-04-03T08:00:00Z',
    status: 'Sent',
    preferredChannel: 'SMS',
    messagePreview: 'Hi Zendaya, thank you for visiting us! Could you spare 1 minute to leave a review?',
    serviceName: 'Full Head Highlights'
  }
];

export const MOCK_COMMUNICATION_TEMPLATES: MarketingTemplate[] = [
  {
    id: 'tpl-1',
    name: 'Appointment Reminder (Standard)',
    category: 'Appt_Reminder',
    channel: 'WhatsApp',
    content: 'Hi {{client_name}}, this is a friendly reminder for your appointment for {{service_name}} tomorrow at {{time}}. We look forward to seeing you!'
  },
  {
    id: 'tpl-2',
    name: 'Birthday Greeting',
    category: 'Birthday',
    channel: 'SMS',
    content: 'Happy Birthday {{client_name}}! 🎂 To celebrate, enjoy 20% off your next service at SalonFlow. Valid for 30 days.'
  },
  {
    id: 'tpl-3',
    name: 'Service Follow-up',
    category: 'Follow_up',
    channel: 'WhatsApp',
    content: 'Hi {{client_name}}, we hope you loved your {{service_name}}! Do not hesitate to contact us if you have any questions about aftercare.'
  },
  {
    id: 'tpl-4',
    name: 'Membership Renewal',
    category: 'Renewal',
    channel: 'Email',
    content: 'Dear {{client_name}}, your {{membership_name}} is due for renewal. Tap here to continue your exclusive benefits.'
  }
];
