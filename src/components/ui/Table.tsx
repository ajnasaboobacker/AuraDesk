import * as React from 'react';

export const Table = React.forwardRef<HTMLTableElement, React.HTMLAttributes<HTMLTableElement>>(
  ({ className, ...props }, ref) => (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <table
        ref={ref}
        style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}
        className={className}
        {...props}
      />
    </div>
  )
);
Table.displayName = 'Table';

export const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <thead ref={ref} className={className} {...props} />
);
TableHeader.displayName = 'TableHeader';

export const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <tbody ref={ref} className={className} {...props} />
);
TableBody.displayName = 'TableBody';

export const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr
      ref={ref}
      style={{
        borderBottom: '1px solid var(--color-surface-container-high)',
        transition: 'background-color 0.2s',
      }}
      className={className}
      {...props}
    />
  )
);
TableRow.displayName = 'TableRow';

export const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <th
      ref={ref}
      style={{
        padding: 'var(--spacing-4)',
        fontWeight: 500,
        color: 'var(--color-on-surface-variant)',
        fontSize: '0.875rem',
      }}
      className={className}
      {...props}
    />
  )
);
TableHead.displayName = 'TableHead';

export const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <td
      ref={ref}
      style={{
        padding: 'var(--spacing-4)',
        verticalAlign: 'middle',
      }}
      className={className}
      {...props}
    />
  )
);
TableCell.displayName = 'TableCell';
