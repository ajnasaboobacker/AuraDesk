import { useState, useMemo } from 'react';
import { Plus, Search } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Tabs } from '../../components/ui/Tabs';
import { MOCK_MEMBERSHIPS, MOCK_PACKAGES } from './mockData';
import { MembershipCard, PackageCard } from './components/MembershipCards';
import { MembershipDrawer } from './components/MembershipDrawer';
import { PackageDrawer } from './components/PackageDrawer';
import type { Membership, Package } from './types';

export default function MembershipsPage() {
  const [search, setSearch] = useState('');
  const [showArchived, setShowArchived] = useState(false);
  const [activeTab, setActiveTab] = useState('memberships');
  
  // Drawer states
  const [isMemDrawerOpen, setIsMemDrawerOpen] = useState(false);
  const [isPkgDrawerOpen, setIsPkgDrawerOpen] = useState(false);
  const [selectedMem, setSelectedMem] = useState<Membership | null>(null);
  const [selectedPkg, setSelectedPkg] = useState<Package | null>(null);

  const handleEditMem = (mem: Membership) => {
    setSelectedMem(mem);
    setIsMemDrawerOpen(true);
  };

  const handleEditPkg = (pkg: Package) => {
    setSelectedPkg(pkg);
    setIsPkgDrawerOpen(true);
  };

  const handleCreateNew = () => {
    setSelectedMem(null);
    setSelectedPkg(null);
    if (activeTab === 'memberships') {
      setIsMemDrawerOpen(true);
    } else {
      setIsPkgDrawerOpen(true);
    }
  };

  const filteredMemberships = useMemo(() => {
    return MOCK_MEMBERSHIPS.filter(m => 
      (m.name.toLowerCase().includes(search.toLowerCase()) || m.description.toLowerCase().includes(search.toLowerCase())) &&
      (showArchived ? m.status === 'Archived' : m.status !== 'Archived')
    );
  }, [search, showArchived]);

  const filteredPackages = useMemo(() => {
    return MOCK_PACKAGES.filter(p => 
      (p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())) &&
      (showArchived ? p.status === 'Archived' : p.status !== 'Archived')
    );
  }, [search, showArchived]);

  const tabsData = [
    {
      id: 'memberships',
      label: 'Membership Plans',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--spacing-6)', padding: 'var(--spacing-6) 0' }}>
          {filteredMemberships.map(m => (
            <MembershipCard key={m.id} item={m} onEdit={handleEditMem} />
          ))}
          <div 
            style={{
              border: '2px dashed var(--color-surface-container-high)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--spacing-8)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', backgroundColor: 'var(--color-surface-container-lowest)',
              minHeight: 300, transition: 'background-color 0.2s'
            }}
            onClick={() => { setSelectedMem(null); setIsMemDrawerOpen(true); }}
          >
            <div style={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: 'var(--color-surface-container-high)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-4)' }}>
              <Plus size={24} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div style={{ fontWeight: 600, color: 'var(--color-on-surface)' }}>Create New Membership</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)', marginTop: 'var(--spacing-2)' }}>Recurring revenue plans for loyal clients</div>
          </div>
        </div>
      )
    },
    {
      id: 'packages',
      label: 'Service Packages',
      content: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--spacing-6)', padding: 'var(--spacing-6) 0' }}>
          {filteredPackages.map(p => (
            <PackageCard key={p.id} item={p} onEdit={handleEditPkg} />
          ))}
          <div 
            style={{
              border: '2px dashed var(--color-surface-container-high)',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--spacing-8)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', backgroundColor: 'var(--color-surface-container-lowest)',
              minHeight: 300, transition: 'background-color 0.2s'
            }}
            onClick={() => { setSelectedPkg(null); setIsPkgDrawerOpen(true); }}
          >
            <div style={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: 'var(--color-surface-container-high)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-4)' }}>
              <Plus size={24} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div style={{ fontWeight: 600, color: 'var(--color-on-surface)' }}>Create New Package</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)', marginTop: 'var(--spacing-2)' }}>Prepaid bundles and gift options</div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-6)' }}>
      {/* Header section */}
      <div style={{ flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-4)' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 600, margin: '0 0 var(--spacing-1) 0' }}>Memberships & Packages</h1>
            <p style={{ color: 'var(--color-on-surface-variant)', margin: 0, fontSize: '0.875rem' }}>Drive recurring revenue and client loyalty with premium plans.</p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
             <Button variant="secondary" onClick={() => setShowArchived(!showArchived)}>
              {showArchived ? 'View Active' : 'View Archived'}
            </Button>
            <Button variant="primary" onClick={handleCreateNew}>
              <Plus size={18} /> New {activeTab === 'memberships' ? 'Membership' : 'Package'}
            </Button>
          </div>
        </div>

        {/* Filter bar */}
        <div style={{
          display: 'flex', gap: 'var(--spacing-4)', alignItems: 'center',
          backgroundColor: 'var(--color-surface)', border: '1px solid var(--color-surface-container-high)',
          padding: 'var(--spacing-3) var(--spacing-4)', borderRadius: 'var(--radius-lg)'
        }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-on-surface-variant)' }} />
            <Input 
              placeholder="Search by name, description, or status..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ paddingLeft: 40, border: 'none', backgroundColor: 'transparent' }}
            />
          </div>
        </div>
      </div>

      {/* Main Tabs section */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <Tabs 
          tabs={tabsData} 
          defaultTab={activeTab} 
          onTabChange={(id: string) => setActiveTab(id)}
        />
      </div>

      <MembershipDrawer 
        isOpen={isMemDrawerOpen}
        onClose={() => setIsMemDrawerOpen(false)}
        membership={selectedMem}
        onSubmit={() => setIsMemDrawerOpen(false)}
      />

      <PackageDrawer 
        isOpen={isPkgDrawerOpen}
        onClose={() => setIsPkgDrawerOpen(false)}
        pkg={selectedPkg}
        onSubmit={() => setIsPkgDrawerOpen(false)}
      />
    </div>
  );
}
