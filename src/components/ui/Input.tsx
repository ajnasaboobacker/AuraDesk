import * as React from 'react';
import { cn } from './utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          'ui-input',
          {
            'ui-input-error': error,
          },
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = 'Input';
