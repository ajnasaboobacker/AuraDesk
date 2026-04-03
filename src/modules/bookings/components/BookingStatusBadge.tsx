
import type { BadgeProps } from '../../../components/ui/Badge';
import { Badge } from '../../../components/ui/Badge';
import type { BookingStatus } from '../types';

export const BookingStatusBadge = ({ status, className, style }: { status: BookingStatus; className?: string; style?: React.CSSProperties }) => {
  let variant: BadgeProps['variant'] = 'neutral';

  switch (status) {
    case 'Pending':
      variant = 'warning';
      break;
    case 'Confirmed':
      variant = 'primary';
      break;
    case 'Arrived':
      variant = 'neutral'; // Maybe slightly different neutral?
      break;
    case 'In Service':
      variant = 'secondary';
      break;
    case 'Completed':
      variant = 'success';
      break;
    case 'Cancelled':
    case 'No-show':
      variant = 'danger';
      break;
  }

  return <Badge variant={variant} className={className} style={style}>{status}</Badge>;
};
