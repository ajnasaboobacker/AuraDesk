import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Filter, Users } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { EmptyState } from '../../components/ui/EmptyState';
import { MOCK_CLIENTS } from './mockData';
import { ClientFormModal } from './components/ClientFormModal';
import type { ClientStatus } from './types';

const getStatusVariant = (status: ClientStatus) => {
  switch (status) {
    case 'VIP': return 'primary';
    case 'New': return 'success';
    case 'Churn Risk': return 'danger';
    default: return 'neutral';
  }
};

export default function ClientsListPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);

  const filteredClients = MOCK_CLIENTS.filter(c =>
    `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-6)' }}>
      {/* Page Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="headline-sm" style={{ margin: 0 }}>Clients</h1>
        <Button variant="primary" onClick={() => setIsFormOpen(true)}>
          <Plus size={16} /> New Client
        </Button>
      </div>

      {/* Toolbar */}
      <div style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'center' }}>
        <div style={{ flex: 1, maxWidth: '420px', position: 'relative' }}>
          <Search
            size={18}
            style={{
              position: 'absolute', left: 'var(--spacing-3)', top: '50%',
              transform: 'translateY(-50%)', color: 'var(--color-on-surface-variant)',
              pointerEvents: 'none',
            }}
          />
          <input
            className="ui-input"
            style={{ paddingLeft: 'var(--spacing-10)' }}
            placeholder="Search by name, phone, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="secondary">
          <Filter size={16} /> Filters
        </Button>
      </div>

      {/* Client Table */}
      <div style={{
        flex: 1,
        backgroundColor: 'var(--color-surface)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-surface-container-high)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {filteredClients.length > 0 ? (
          <div style={{ overflowX: 'auto', flex: 1 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{
                  borderBottom: '1px solid var(--color-surface-container-high)',
                  backgroundColor: 'var(--color-surface-container-lowest)',
                }}>
                  {['Client', 'Contact', 'Last Visit', 'Visits', 'Total Spend', 'Status'].map(col => (
                    <th
                      key={col}
                      style={{
                        padding: 'var(--spacing-4) var(--spacing-6)',
                        fontWeight: 500,
                        fontSize: '0.8125rem',
                        color: 'var(--color-on-surface-variant)',
                        letterSpacing: '0.03em',
                        textTransform: 'uppercase',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredClients.map(client => (
                  <tr
                    key={client.id}
                    onClick={() => navigate(`/clients/${client.id}`)}
                    style={{
                      borderBottom: '1px solid var(--color-surface-container-high)',
                      cursor: 'pointer',
                      transition: 'background-color 0.15s ease',
                    }}
                    onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-surface-container-lowest)')}
                    onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <td style={{ padding: 'var(--spacing-4) var(--spacing-6)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
                        {client.avatar ? (
                          <img
                            src={client.avatar}
                            alt=""
                            style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }}
                          />
                        ) : (
                          <div style={{
                            width: 36, height: 36, borderRadius: '50%',
                            backgroundColor: 'var(--color-surface-container-highest)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontWeight: 500, fontSize: '0.875rem', color: 'var(--color-on-surface-variant)',
                          }}>
                            {client.firstName[0]}{client.lastName[0]}
                          </div>
                        )}
                        <div>
                          <div style={{ fontWeight: 500 }}>{client.firstName} {client.lastName}</div>
                          <div style={{ fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)' }}>
                            {client.tags.join(', ')}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: 'var(--spacing-4) var(--spacing-6)', color: 'var(--color-on-surface-variant)' }}>
                      <div>{client.phone}</div>
                      <div style={{ fontSize: '0.8125rem' }}>{client.email}</div>
                    </td>
                    <td style={{ padding: 'var(--spacing-4) var(--spacing-6)', color: 'var(--color-on-surface-variant)' }}>
                      {client.lastVisitDate ? client.lastVisitDate.toLocaleDateString() : '—'}
                    </td>
                    <td style={{ padding: 'var(--spacing-4) var(--spacing-6)' }}>
                      {client.totalVisits}
                    </td>
                    <td style={{ padding: 'var(--spacing-4) var(--spacing-6)', fontWeight: 500 }}>
                      ${client.totalSpend.toFixed(2)}
                    </td>
                    <td style={{ padding: 'var(--spacing-4) var(--spacing-6)' }}>
                      <Badge variant={getStatusVariant(client.status)}>{client.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <EmptyState
              icon={searchQuery ? Search : Users}
              title={searchQuery ? 'No clients found' : 'No clients yet'}
              description={
                searchQuery
                  ? `We couldn't find anyone matching "${searchQuery}".`
                  : 'Add your first client to start building your salon\'s client database.'
              }
              action={
                searchQuery
                  ? <Button variant="secondary" onClick={() => setSearchQuery('')}>Clear Search</Button>
                  : <Button variant="primary" onClick={() => setIsFormOpen(true)}><Plus size={16} /> Add Client</Button>
              }
            />
          </div>
        )}
      </div>

      <ClientFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={() => setIsFormOpen(false)}
      />
    </div>
  );
}
