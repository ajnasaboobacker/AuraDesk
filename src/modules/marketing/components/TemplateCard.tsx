import { MessageSquare, Phone, Mail, Edit3, PlayCircle } from 'lucide-react';
import type { MarketingTemplate } from '../types';
import { Button } from '../../../components/ui/Button';
import { Badge } from '../../../components/ui/Badge';
import { Card } from '../../../components/ui/Card';

interface TemplateCardProps {
  template: MarketingTemplate;
  onEdit?: (template: MarketingTemplate) => void;
  onUse?: (template: MarketingTemplate) => void;
}

export default function TemplateCard({ template, onEdit, onUse }: TemplateCardProps) {
  const getChannelIcon = () => {
    switch (template.channel) {
      case 'WhatsApp': return <MessageSquare size={16} />;
      case 'SMS': return <Phone size={16} />;
      case 'Email': return <Mail size={16} />;
      default: return null;
    }
  };

  const getCategoryLabel = () => {
    return template.category.replace('_', ' ');
  };

  return (
    <Card style={{ 
      padding: 'var(--spacing-5)', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: 'var(--spacing-4)',
      height: '100%',
      border: '1px solid var(--border-light)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{
          padding: 'var(--spacing-2)',
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--bg-secondary)',
          color: 'var(--primary-base)'
        }}>
          {getChannelIcon()}
        </div>
        <Badge variant="neutral">{getCategoryLabel()}</Badge>
      </div>

      <div>
        <h4 style={{ fontSize: 'var(--font-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>
          {template.name}
        </h4>
        <div style={{ 
          marginTop: 'var(--spacing-2)',
          fontSize: 'var(--font-sm)', 
          color: 'var(--text-tertiary)',
          lineHeight: 1.6,
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {template.content}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--spacing-2)', marginTop: 'auto' }}>
        <Button variant="ghost" size="sm" style={{ flex: 1 }} onClick={() => onEdit?.(template)}>
          <Edit3 size={14} style={{ marginRight: 'var(--spacing-2)' }} />
          Edit
        </Button>
        <Button variant="tertiary" size="sm" style={{ flex: 1 }} onClick={() => onUse?.(template)}>
          <PlayCircle size={14} style={{ marginRight: 'var(--spacing-2)' }} />
          Use
        </Button>
      </div>
    </Card>
  );
}
