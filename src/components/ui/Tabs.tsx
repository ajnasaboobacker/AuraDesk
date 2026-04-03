import * as React from 'react';
import { cn } from './utils';

export const TabsList = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div
      className={cn('flex items-center gap-4 border-b border-surface-container-high', className)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--spacing-6)',
        borderBottom: '1px solid var(--color-surface-container-high)',
        marginBottom: 'var(--spacing-6)',
      }}
    >
      {children}
    </div>
  );
};

export const TabsTrigger = ({
  active,
  children,
  onClick,
}: {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'none',
        border: 'none',
        padding: 'var(--spacing-3) 0',
        fontSize: '0.875rem',
        fontWeight: active ? 600 : 500,
        color: active ? 'var(--color-primary)' : 'var(--color-on-surface-variant)',
        borderBottom: `2px solid ${active ? 'var(--color-primary)' : 'transparent'}`,
        cursor: 'pointer',
        transition: 'all 0.2s',
        transform: 'translateY(1px)', // to overlap the border
      }}
    >
      {children}
    </button>
  );
};

export const TabsContent = ({ active, children }: { active: boolean; children: React.ReactNode }) => {
  if (!active) return null;
  return <div>{children}</div>;
};

// --- High-level convenience wrapper ---
export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export const Tabs = ({
  tabs,
  defaultTab,
  onTabChange,
}: {
  tabs: TabItem[];
  defaultTab?: string;
  onTabChange?: (id: string) => void;
}) => {
  const [activeTab, setActiveTab] = React.useState(defaultTab ?? tabs[0]?.id);

  const handleTabClick = (id: string) => {
    setActiveTab(id);
    onTabChange?.(id);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <TabsList>
        {tabs.map((tab) => (
          <TabsTrigger
            key={tab.id}
            active={activeTab === tab.id}
            onClick={() => handleTabClick(tab.id)}
          >
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsContent key={tab.id} active={activeTab === tab.id}>
          {tab.content}
        </TabsContent>
      ))}
    </div>
  );
};
