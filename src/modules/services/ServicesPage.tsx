import { useState } from 'react';
import { Plus, Search, Clock, Globe, GlobeLock, Copy, MoreVertical, Scissors } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { MOCK_SERVICES, ALL_CATEGORIES, CATEGORY_COLORS } from './mockData';
import { ServiceDrawer } from './components/ServiceDrawer';
import type { Service, ServiceCategory } from './types';

const formatDuration = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
};

// Service card component — shown within each category group
const ServiceCard = ({
  service,
  onEdit,
}: {
  service: Service;
  onEdit: (s: Service) => void;
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      style={{
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-surface-container-high)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--spacing-5)',
        display: 'flex',
        gap: 'var(--spacing-4)',
        position: 'relative',
        transition: 'box-shadow 0.2s',
        cursor: 'default',
        opacity: service.status === 'Inactive' ? 0.6 : 1,
      }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = 'var(--shadow-ambient)')}
      onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; setMenuOpen(false); }}
    >
      {/* Category accent strip */}
      <div style={{
        width: 3,
        borderRadius: 4,
        backgroundColor: service.color,
        flexShrink: 0,
        alignSelf: 'stretch',
      }} />

      {/* Content */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--spacing-3)' }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9375rem', marginBottom: 'var(--spacing-1)' }}>
              {service.name}
            </div>
            {service.description && (
              <div style={{
                fontSize: '0.8125rem',
                color: 'var(--color-on-surface-variant)',
                overflow: 'hidden',
                display: '-webkit-box',
                WebkitLineClamp: 1,
                WebkitBoxOrient: 'vertical',
                marginBottom: 'var(--spacing-3)',
              }}>
                {service.description}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', flexShrink: 0 }}>
            {service.status === 'Inactive' && <Badge variant="neutral">Inactive</Badge>}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setMenuOpen(v => !v)}
                style={{
                  width: 28, height: 28,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'none', border: 'none', cursor: 'pointer',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--color-on-surface-variant)',
                }}
              >
                <MoreVertical size={16} />
              </button>
              {menuOpen && (
                <div style={{
                  position: 'absolute', right: 0, top: '100%', zIndex: 10,
                  backgroundColor: 'var(--color-surface)',
                  border: '1px solid var(--color-surface-container-high)',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-ambient)',
                  padding: 'var(--spacing-2)',
                  minWidth: '160px',
                }}>
                  {[
                    { label: 'Edit Service', action: () => { setMenuOpen(false); onEdit(service); } },
                    { label: 'Duplicate', action: () => setMenuOpen(false) },
                    { label: service.status === 'Active' ? 'Deactivate' : 'Activate', action: () => setMenuOpen(false) },
                  ].map(item => (
                    <button
                      key={item.label}
                      onClick={item.action}
                      style={{
                        display: 'block', width: '100%', textAlign: 'left',
                        padding: 'var(--spacing-2) var(--spacing-3)',
                        background: 'none', border: 'none', cursor: 'pointer',
                        borderRadius: 'var(--radius-sm)',
                        fontSize: '0.875rem',
                        color: item.label === 'Deactivate' ? 'var(--color-error, #e11d48)' : 'inherit',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-surface-container-lowest)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Meta row */}
        <div style={{ display: 'flex', gap: 'var(--spacing-5)', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-on-surface-variant)', fontSize: '0.8125rem' }}>
            <Clock size={14} />
            {formatDuration(service.duration)}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontSize: '0.9375rem', fontWeight: 600 }}>
            {service.discountedPrice ? (
              <>
                <span style={{ color: 'var(--color-on-surface-variant)', textDecoration: 'line-through', fontWeight: 400, fontSize: '0.8125rem' }}>
                  ${service.price}
                </span>
                <span style={{ color: 'var(--color-primary)' }}>${service.discountedPrice}</span>
              </>
            ) : (
              <span>${service.price}</span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-1)', color: service.onlineBooking ? 'var(--color-primary)' : 'var(--color-on-surface-variant)', fontSize: '0.75rem' }}>
            {service.onlineBooking ? <Globe size={13} /> : <GlobeLock size={13} />}
            {service.onlineBooking ? 'Online' : 'Staff only'}
          </div>

          {service.addons.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-1)', color: 'var(--color-on-surface-variant)', fontSize: '0.75rem' }}>
              <Copy size={12} />
              {service.addons.length} add-on{service.addons.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function ServicesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'All'>('All');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const openNew = () => { setEditingService(null); setDrawerOpen(true); };
  const openEdit = (s: Service) => { setEditingService(s); setDrawerOpen(true); };
  const closeDrawer = () => { setDrawerOpen(false); setEditingService(null); };

  // Filtered services
  const filtered = MOCK_SERVICES.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || s.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Group by category for display
  const grouped = ALL_CATEGORIES.reduce<Record<string, Service[]>>((acc, cat) => {
    const services = filtered.filter(s => s.category === cat);
    if (services.length > 0) acc[cat] = services;
    return acc;
  }, {});

  const isEmpty = Object.keys(grouped).length === 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-6)' }}>

      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="headline-sm" style={{ margin: 0 }}>Services</h1>
        <Button variant="primary" onClick={openNew}>
          <Plus size={16} /> New Service
        </Button>
      </div>

      {/* Toolbar: Search + Category Chips */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
        {/* Search */}
        <div style={{ position: 'relative', maxWidth: 400 }}>
          <Search size={16} style={{
            position: 'absolute', left: 'var(--spacing-3)', top: '50%',
            transform: 'translateY(-50%)', color: 'var(--color-on-surface-variant)',
            pointerEvents: 'none',
          }} />
          <input
            className="ui-input"
            style={{ paddingLeft: 'var(--spacing-10)' }}
            placeholder="Search services..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', gap: 'var(--spacing-2)', flexWrap: 'wrap' }}>
          {(['All', ...ALL_CATEGORIES] as const).map(cat => {
            const active = activeCategory === cat;
            const color = cat !== 'All' ? CATEGORY_COLORS[cat] : undefined;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat as ServiceCategory | 'All')}
                style={{
                  padding: 'var(--spacing-1) var(--spacing-4)',
                  borderRadius: 'var(--radius-full)',
                  border: `1.5px solid ${active ? (color ?? 'var(--color-primary)') : 'var(--color-surface-container-high)'}`,
                  backgroundColor: active ? (color ?? 'var(--color-primary)') : 'var(--color-surface)',
                  color: active ? '#fff' : 'var(--color-on-surface)',
                  cursor: 'pointer',
                  fontSize: '0.8125rem',
                  fontWeight: active ? 600 : 400,
                  transition: 'all 0.15s',
                  display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)',
                }}
              >
                {cat !== 'All' && (
                  <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: active ? 'rgba(255,255,255,0.7)' : color, flexShrink: 0 }} />
                )}
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Services List — Grouped by Category */}
      <div style={{ flex: 1, overflowY: 'auto', paddingRight: 'var(--spacing-1)' }}>
        {isEmpty ? (
          <EmptyState
            icon={Scissors}
            title={searchQuery ? 'No services found' : 'No services yet'}
            description={
              searchQuery
                ? `No services match "${searchQuery}". Try a different search.`
                : 'Create your first service to start accepting bookings.'
            }
            action={
              !searchQuery
                ? <Button variant="primary" onClick={openNew}><Plus size={16} /> Create Service</Button>
                : undefined
            }
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)' }}>
            {Object.entries(grouped).map(([category, services]) => (
              <div key={category}>
                {/* Category Header */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)',
                  marginBottom: 'var(--spacing-4)',
                }}>
                  <div style={{
                    width: 10, height: 10, borderRadius: '50%',
                    backgroundColor: CATEGORY_COLORS[category],
                    flexShrink: 0,
                  }} />
                  <h2 style={{
                    margin: 0,
                    fontSize: '1rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-serif)',
                  }}>
                    {category}
                  </h2>
                  <span style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-on-surface-variant)',
                    backgroundColor: 'var(--color-surface-container-highest)',
                    borderRadius: 'var(--radius-full)',
                    padding: '1px 8px',
                    fontWeight: 500,
                  }}>
                    {services.length}
                  </span>
                  <div style={{ flex: 1, height: 1, backgroundColor: 'var(--color-surface-container-high)' }} />
                </div>

                {/* Service Cards Grid */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
                  gap: 'var(--spacing-3)',
                }}>
                  {services.map(service => (
                    <ServiceCard key={service.id} service={service} onEdit={openEdit} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Service Drawer */}
      <ServiceDrawer
        isOpen={drawerOpen}
        onClose={closeDrawer}
        service={editingService}
        onSubmit={closeDrawer}
      />
    </div>
  );
}
