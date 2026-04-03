
export type ReminderType = 'Appt_Reminder' | 'Follow_up' | 'Birthday' | 'Renewal' | 'Review_Request';
export type ReminderStatus = 'Pending' | 'Sent' | 'Scheduled' | 'Dismissed';
export type CommunicationChannel = 'WhatsApp' | 'SMS' | 'Email';

export interface MarketingReminder {
  id: string;
  clientId: string;
  clientName: string;
  type: ReminderType;
  date: string;
  status: ReminderStatus;
  preferredChannel: CommunicationChannel;
  messagePreview: string;
  serviceName?: string;
}

export interface MarketingTemplate {
  id: string;
  name: string;
  category: ReminderType;
  content: string;
  channel: CommunicationChannel;
}
