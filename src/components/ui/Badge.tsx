import * as React from 'react';
import { cn } from './utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'neutral' | 'success' | 'warning' | 'danger';
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'neutral', ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          'badge',
          {
            'badge-primary': variant === 'primary',
            'badge-secondary': variant === 'secondary',
            'badge-neutral': variant === 'neutral',
            'badge-success': variant === 'success',
            'badge-warning': variant === 'warning',
            'badge-danger': variant === 'danger',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Badge.displayName = 'Badge';
