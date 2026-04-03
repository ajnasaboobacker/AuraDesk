import * as React from 'react';
import { cn } from './utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'ui-input',
          {
            'ui-input-error': error,
          },
          className
        )}
        style={{ minHeight: '100px', resize: 'vertical' }}
        {...props}
      />
    );
  }
);
Textarea.displayName = 'Textarea';
