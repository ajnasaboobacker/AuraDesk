
import { Calendar, Clock } from 'lucide-react';
import { Button } from './Button';

export const DatePickerPlaceholder = () => {
  return (
    <Button variant="secondary" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--color-on-surface-variant)', fontWeight: 400 }}>
      <Calendar size={16} style={{ marginRight: 'var(--spacing-2)' }} />
      Select date...
    </Button>
  );
};

export const TimePickerPlaceholder = () => {
  return (
    <Button variant="secondary" style={{ width: '100%', justifyContent: 'flex-start', color: 'var(--color-on-surface-variant)', fontWeight: 400 }}>
      <Clock size={16} style={{ marginRight: 'var(--spacing-2)' }} />
      Select time...
    </Button>
  );
};
