import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, Calendar, Edit, MessageSquare, Clock, Users } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Tabs';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { EmptyState } from '../../components/ui/EmptyState';
import { MOCK_CLIENTS } from './mockData';
import { ClientFormModal } from './components/ClientFormModal';

export default function ClientProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const client = useMemo(() => MOCK_CLIENTS.find(c => c.id === id), [id]);

  if (!client) {
    return (
      <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <EmptyState
          icon={Users}
          title="Client Not Found"
          description="The requested client could not be located."
          action={<Button variant="secondary" onClick={() => navigate('/clients')}>Back to Clients</Button>}
        />
      </div>
    );
  }

  const tabs = [
    {
      id: 'history',
      label: 'Overview & History',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
          {/* Upcoming Appointments */}
          <div>
            <h3 className="title-md" style={{ marginBottom: 'var(--spacing-4)' }}>Upcoming Appointments</h3>
            {client.upcomingAppointments.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                {client.upcomingAppointments.map(app => (
                  <Card key={app.id} style={{ padding: 'var(--spacing-4)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 600 }}>{app.serviceName}</div>
                        <div style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>with {app.staffName}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-primary)', fontWeight: 500 }}>
                        <Clock size={16} />
                        {app.date.toLocaleDateString()} at {app.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--color-on-surface-variant)', margin: 0 }}>No upcoming appointments scheduled.</p>
            )}
          </div>

          {/* Past Visits */}
          <div>
            <h3 className="title-md" style={{ marginBottom: 'var(--spacing-4)' }}>Visit History</h3>
            {client.pastVisits.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                {client.pastVisits.map(visit => (
                  <Card key={visit.id} style={{ padding: 'var(--spacing-4)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: 'var(--spacing-4)', alignItems: 'center' }}>
                        <div style={{
                          backgroundColor: 'var(--color-surface-container-highest)',
                          padding: 'var(--spacing-2) var(--spacing-3)',
                          borderRadius: 'var(--radius-sm)',
                          textAlign: 'center',
                          minWidth: '56px',
                        }}>
                          <div style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'var(--color-on-surface-variant)', letterSpacing: '0.05em' }}>
                            {visit.date.toLocaleDateString('en-US', { month: 'short' })}
                          </div>
                          <div style={{ fontSize: '1.25rem', fontWeight: 600, lineHeight: 1 }}>
                            {visit.date.getDate()}
                          </div>
                        </div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{visit.serviceName}</div>
                          <div style={{ color: 'var(--color-on-surface-variant)', fontSize: '0.875rem' }}>with {visit.staffName}</div>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--spacing-2)' }}>
                        <div style={{ fontWeight: 600 }}>${visit.price.toFixed(2)}</div>
                        <Badge variant={visit.status === 'Completed' ? 'success' : 'neutral'}>{visit.status}</Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--color-on-surface-variant)', margin: 0 }}>No past visits recorded.</p>
            )}
          </div>
        </div>
      ),
    },
    {
      id: 'notes',
      label: 'Notes & Formulas',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
          <div>
            <h3 className="title-md" style={{ marginBottom: 'var(--spacing-3)' }}>Allergies & Sensitivities</h3>
            {client.allergies.length > 0 ? (
              <div style={{ display: 'flex', gap: 'var(--spacing-2)', flexWrap: 'wrap' }}>
                {client.allergies.map(allergy => (
                  <Badge key={allergy} variant="danger">{allergy}</Badge>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--color-on-surface-variant)', margin: 0 }}>None recorded.</p>
            )}
          </div>

          <Card style={{ padding: 'var(--spacing-5)', backgroundColor: 'var(--color-surface-container-lowest)' }}>
            <h3 className="title-md" style={{ marginBottom: 'var(--spacing-3)' }}>Color Formulas / Service Notes</h3>
            <p style={{
              whiteSpace: 'pre-line',
              margin: 0,
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.875rem',
              color: client.formulaNotes ? 'inherit' : 'var(--color-on-surface-variant)',
            }}>
              {client.formulaNotes || 'No specific formulas recorded yet. Tap Edit to add color formulas.'}
            </p>
          </Card>

          <Card style={{ padding: 'var(--spacing-5)', backgroundColor: 'var(--color-surface-container-lowest)' }}>
            <h3 className="title-md" style={{ marginBottom: 'var(--spacing-3)' }}>General Preferences</h3>
            <p style={{
              whiteSpace: 'pre-line',
              margin: 0,
              color: client.generalNotes ? 'inherit' : 'var(--color-on-surface-variant)',
            }}>
              {client.generalNotes || 'No general notes recorded yet.'}
            </p>
          </Card>
        </div>
      ),
    },
    {
      id: 'gallery',
      label: 'Gallery',
      content: (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-4)' }}>
            <h3 className="title-md" style={{ margin: 0 }}>Before &amp; After Photos</h3>
            <Button variant="secondary">Upload Photo</Button>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: 'var(--spacing-4)',
          }}>
            {[1, 2, 3].map((item) => (
              <div key={item} style={{
                aspectRatio: '3/4',
                backgroundColor: 'var(--color-surface-container-highest)',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--spacing-2)',
                color: 'var(--color-on-surface-variant)',
                fontSize: '0.875rem',
                border: '1px dashed var(--color-surface-container-high)',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
              }}>
                <span style={{ fontSize: '1.5rem' }}>📷</span>
                <span>Add Photo</span>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'billing',
      label: 'Billing & Memberships',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
          {client.membershipStatus && (
            <Card style={{
              padding: 'var(--spacing-5)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: 'linear-gradient(135deg, var(--color-surface-container-lowest), var(--color-surface-container-high))',
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-1)' }}>
                  Active Membership
                </div>
                <div style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                  {client.membershipStatus}
                </div>
              </div>
              {client.packageBalance !== undefined && (
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>Package Balance</div>
                  <div style={{ fontSize: '2rem', fontWeight: 600, lineHeight: 1 }}>{client.packageBalance}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>uses remaining</div>
                </div>
              )}
            </Card>
          )}

          <div>
            <h3 className="title-md" style={{ marginBottom: 'var(--spacing-3)' }}>Recent Invoices</h3>
            {client.pastVisits.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                {client.pastVisits.slice(0, 3).map(visit => (
                  <div
                    key={visit.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: 'var(--spacing-4)',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--color-surface-container-lowest)',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 500 }}>{visit.serviceName}</div>
                      <div style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>
                        {visit.date.toLocaleDateString()}
                      </div>
                    </div>
                    <div style={{ fontWeight: 600 }}>${visit.price.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--color-on-surface-variant)', margin: 0 }}>No invoices found.</p>
            )}
          </div>
        </div>
      ),
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--spacing-6)' }}>
      {/* Breadcrumb / Top Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Button variant="ghost" onClick={() => navigate('/clients')}>
          <ArrowLeft size={18} /> Back to Clients
        </Button>
        <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
          <Button variant="secondary" onClick={() => setIsEditModalOpen(true)}>
            <Edit size={16} /> Edit Profile
          </Button>
          <Button variant="primary">
            <Calendar size={16} /> Book Appointment
          </Button>
        </div>
      </div>

      {/* Main Layout */}
      <div style={{ display: 'flex', gap: 'var(--spacing-6)', flex: 1, minHeight: 0, overflow: 'hidden' }}>

        {/* Left Sidebar */}
        <div style={{ width: '300px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)', overflowY: 'auto', paddingRight: 'var(--spacing-2)' }}>

          {/* Identity Card */}
          <Card style={{ padding: 'var(--spacing-6)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            {client.avatar ? (
              <img
                src={client.avatar}
                alt={`${client.firstName} ${client.lastName}`}
                style={{ width: 88, height: 88, borderRadius: '50%', objectFit: 'cover', marginBottom: 'var(--spacing-4)' }}
              />
            ) : (
              <div style={{
                width: 88, height: 88, borderRadius: '50%',
                backgroundColor: 'var(--color-surface-container-highest)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.75rem', fontWeight: 600, marginBottom: 'var(--spacing-4)',
                color: 'var(--color-on-surface-variant)',
              }}>
                {client.firstName[0]}{client.lastName[0]}
              </div>
            )}
            <h2 style={{ margin: 0, marginBottom: 'var(--spacing-2)', fontSize: '1.25rem', fontWeight: 600 }}>
              {client.firstName} {client.lastName}
            </h2>
            <div style={{ display: 'flex', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-4)', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Badge variant={client.status === 'VIP' ? 'primary' : client.status === 'New' ? 'success' : client.status === 'Churn Risk' ? 'danger' : 'neutral'}>
                {client.status}
              </Badge>
              {client.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
            </div>
            <div style={{ display: 'flex', width: '100%', gap: 'var(--spacing-2)', borderTop: '1px solid var(--color-surface-container-high)', paddingTop: 'var(--spacing-4)' }}>
              <Button variant="secondary" style={{ flex: 1 }}><Phone size={15} /> Call</Button>
              <Button variant="secondary" style={{ flex: 1 }}><MessageSquare size={15} /> SMS</Button>
            </div>
          </Card>

          {/* Contact Details */}
          <Card style={{ padding: 'var(--spacing-4)' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-4)', fontWeight: 500 }}>
              Contact
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', fontSize: '0.875rem' }}>
                <Phone size={15} style={{ color: 'var(--color-on-surface-variant)', flexShrink: 0 }} />
                <span>{client.phone}</span>
              </div>
              {client.email && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', fontSize: '0.875rem' }}>
                  <Mail size={15} style={{ color: 'var(--color-on-surface-variant)', flexShrink: 0 }} />
                  <span style={{ wordBreak: 'break-all' }}>{client.email}</span>
                </div>
              )}
            </div>
          </Card>

          {/* Lifetime Stats */}
          <Card style={{ padding: 'var(--spacing-4)' }}>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-4)', fontWeight: 500 }}>
              Lifetime Stats
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1 }}>{client.totalVisits}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', marginTop: 'var(--spacing-1)' }}>Visits</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1 }}>${client.totalSpend.toFixed(0)}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', marginTop: 'var(--spacing-1)' }}>Spend</div>
              </div>
              <div style={{ gridColumn: 'span 2', borderTop: '1px solid var(--color-surface-container-high)', paddingTop: 'var(--spacing-3)' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>Client Since</div>
                <div style={{ fontWeight: 500, marginTop: 'var(--spacing-1)' }}>{client.joinedDate.toLocaleDateString()}</div>
              </div>
            </div>
          </Card>

        </div>

        {/* Right Tab Area */}
        <div style={{ flex: 1, overflowY: 'auto', minWidth: 0 }}>
          <Tabs tabs={tabs} defaultTab="history" />
        </div>

      </div>

      <ClientFormModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        client={client}
        onSubmit={() => setIsEditModalOpen(false)}
      />
    </div>
  );
}
