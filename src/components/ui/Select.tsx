import * as React from 'react';
import { cn } from './utils';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, children, ...props }, ref) => {
    return (
      <div className="ui-select-wrapper">
        <select
          ref={ref}
          className={cn(
            'ui-input',
            { 'ui-input-error': error },
            className
          )}
          {...props}
        >
          {children}
        </select>
        {/* Basic chevron using CSS or SVG inline for purity */}
      </div>
    );
  }
);
Select.displayName = 'Select';
