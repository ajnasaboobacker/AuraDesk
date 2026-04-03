import { Check, Users, Tag } from 'lucide-react';
import type { Membership, Package } from '../types';
import { Button } from '../../../components/ui/Button';

interface CardProps<T> {
  item: T;
  onEdit: (item: T) => void;
}

export const MembershipCard = ({ item, onEdit }: CardProps<Membership>) => {
  return (
    <div style={{
      backgroundColor: 'var(--color-surface)',
      border: '1px solid var(--color-surface-container-high)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'default',
      position: 'relative',
    }}>
      {item.isPopular && (
        <div style={{
          position: 'absolute', top: 12, right: -30,
          backgroundColor: 'var(--color-primary)', color: 'white',
          padding: '4px 35px', fontSize: '0.625rem', fontWeight: 700,
          transform: 'rotate(45deg)', zIndex: 1, textTransform: 'uppercase',
          letterSpacing: '0.05em', boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}>
          Popular
        </div>
      )}

      {/* Header */}
      <div style={{ padding: 'var(--spacing-6)', backgroundColor: item.color + '08', borderBottom: '1px solid var(--color-surface-container-high)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-1)' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-on-surface)' }}>{item.name}</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--spacing-1)' }}>
          <span style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-on-surface)' }}>${item.price}</span>
          <span style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)' }}>/{item.frequency.toLowerCase()}</span>
        </div>
      </div>

      {/* Benefits */}
      <div style={{ padding: 'var(--spacing-6)', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', lineHeight: 1.5 }}>
          {item.description}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
          {item.benefits.map(benefit => (
            <div key={benefit.id} style={{ display: 'flex', gap: 'var(--spacing-3)', alignItems: 'flex-start' }}>
              <div style={{
                width: 18, height: 18, borderRadius: '50%', backgroundColor: item.color + '22',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2
              }}>
                <Check size={12} style={{ color: item.color }} />
              </div>
              <span style={{ fontSize: '0.8125rem', color: 'var(--color-on-surface)', lineHeight: 1.4 }}>
                {benefit.description}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        padding: 'var(--spacing-4) var(--spacing-6)',
        borderTop: '1px solid var(--color-surface-container-low)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        backgroundColor: 'var(--color-surface-container-lowest)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-on-surface-variant)', fontSize: '0.75rem' }}>
          <Users size={14} />
          <span>{item.activeMemberCount} active members</span>
        </div>
        <Button variant="secondary" size="sm" onClick={() => onEdit(item)}>Manage</Button>
      </div>
    </div>
  );
};

export const PackageCard = ({ item, onEdit }: CardProps<Package>) => {
  const savings = item.retailValue - item.price;
  const savingsPercent = Math.round((savings / item.retailValue) * 100);

  return (
    <div style={{
      backgroundColor: 'var(--color-surface)',
      border: '1px solid var(--color-surface-container-high)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Visual Header */}
      <div style={{ height: 6, backgroundColor: item.color }} />
      
      <div style={{ padding: 'var(--spacing-6)', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-4)' }}>
          <div style={{
            padding: '4px 10px', backgroundColor: 'var(--color-primary-container)',
            color: 'var(--color-on-primary-container)', borderRadius: 'var(--radius-full)',
            fontSize: '0.625rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em'
          }}>
            Save ${savings} ({savingsPercent}%)
          </div>
          <div style={{ color: 'var(--color-on-surface-variant)', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.75rem' }}>
            <Tag size={12} />
            <span>{item.soldCount} sold</span>
          </div>
        </div>

        <h3 style={{ margin: '0 0 var(--spacing-2) 0', fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>{item.name}</h3>
        <p style={{ margin: '0 0 var(--spacing-6) 0', fontSize: '0.8125rem', color: 'var(--color-on-surface-variant)', lineHeight: 1.5 }}>
          {item.description}
        </p>

        {/* Contents */}
        <div style={{
          backgroundColor: 'var(--color-surface-container-lowest)',
          borderRadius: 'var(--radius-md)',
          padding: 'var(--spacing-4)',
          marginBottom: 'var(--spacing-6)',
          flex: 1
        }}>
          <div style={{ fontSize: '0.625rem', fontWeight: 600, textTransform: 'uppercase', color: 'var(--color-on-surface-variant)', marginBottom: 'var(--spacing-3)', letterSpacing: '0.05em' }}>
            What's Included
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-2)' }}>
            {item.services.map((svc, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
                <span style={{ color: 'var(--color-on-surface)' }}>
                  {svc.quantity}x Service Item
                </span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)', textDecoration: 'line-through' }}>
              Value: ${item.retailValue}
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-on-surface)' }}>
              ${item.price}
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={() => onEdit(item)}>Manage</Button>
        </div>
      </div>
    </div>
  );
};
