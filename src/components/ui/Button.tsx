import * as React from 'react';
import { cn } from './utils';
import '../../styles/components.css'; // Ensure component styles are loaded

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'btn-base', // Let's define a generic base class for focus/alignment
          {
            'btn-primary': variant === 'primary',
            'sec-btn': variant === 'secondary',
            'tertiary-btn': variant === 'tertiary',
            'btn-ghost': variant === 'ghost',
            'btn-icon': variant === 'icon' || size === 'icon',
            'size-sm': size === 'sm',
            'size-md': size === 'md',
            'size-lg': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
