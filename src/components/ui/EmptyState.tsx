import * as React from 'react';

import { Search } from 'lucide-react';

export const EmptyState = ({
  title,
  description,
  icon: Icon = Search,
  action,
}: {
  title: string;
  description: string;
  icon?: React.ElementType;
  action?: React.ReactNode;
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-16) var(--spacing-6)',
        textAlign: 'center',
        backgroundColor: 'var(--color-surface-container-lowest)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-ambient)',
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'var(--color-surface-container-low)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 'var(--spacing-6)',
          color: 'var(--color-on-surface-variant)',
        }}
      >
        <Icon size={32} strokeWidth={1.5} />
      </div>
      <h3 style={{ margin: 0, marginBottom: 'var(--spacing-2)', fontSize: '1.25rem', fontFamily: 'var(--font-serif)' }}>
        {title}
      </h3>
      <p style={{ margin: 0, marginBottom: 'var(--spacing-6)', color: 'var(--color-on-surface-variant)', maxWidth: 400 }}>
        {description}
      </p>
      {action && <div>{action}</div>}
    </div>
  );
};
