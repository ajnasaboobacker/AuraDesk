import * as React from 'react';
import { cn } from './utils';

export const LoadingSkeleton = ({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) => {
  return (
    <div
      className={cn('ui-skeleton', className)}
      style={{
        backgroundColor: 'var(--color-surface-container-high)',
        borderRadius: 'var(--radius-md)',
        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        ...style,
      }}
    />
  );
};

export const LoadingSpinner = () => {
  return (
    <div
      style={{
        display: 'inline-block',
        width: '24px',
        height: '24px',
        border: '2px solid var(--color-surface-container-highest)',
        borderTopColor: 'var(--color-primary)',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
      }}
    />
  );
};
