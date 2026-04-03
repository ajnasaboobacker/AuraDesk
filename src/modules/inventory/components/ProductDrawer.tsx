
import { useState, useEffect } from 'react';
import { Save, Trash2, History } from 'lucide-react';
import type { InventoryItem, StockCategory } from '../types';
import { Drawer } from '../../../components/ui/Drawer';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { Badge } from '../../../components/ui/Badge';
import { Tabs } from '../../../components/ui/Tabs';

interface ProductDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  item?: InventoryItem | null;
}

const CATEGORIES: StockCategory[] = ['Retail', 'Professional', 'Supplies', 'Equipment'];

export default function ProductDrawer({ isOpen, onClose, item }: ProductDrawerProps) {
  const [formData, setFormData] = useState<Partial<InventoryItem>>({
    name: '',
    category: 'Retail',
    quantity: 0,
    reorderLevel: 5,
    vendor: '',
    costPrice: 0,
    retailPrice: 0,
    sku: '',
  });

  useEffect(() => {
    if (item) {
      setFormData(item);
    } else {
      setFormData({
        name: '',
        category: 'Retail',
        quantity: 0,
        reorderLevel: 5,
        vendor: '',
        costPrice: 0,
        retailPrice: 0,
        sku: '',
      });
    }
  }, [item, isOpen]);

  const handleSave = () => {
    console.log('Saving product:', formData);
    onClose();
  };

  const tabs = [
    {
      id: 'details',
      label: 'Basic Details',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)' }}>
            <label style={{ fontSize: 'var(--font-sm)', fontWeight: 500, color: 'var(--text-secondary)' }}>Product Name</label>
            <Input
              placeholder="e.g. Ultra Hydrating Conditioner"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)' }}>
              <label style={{ fontSize: 'var(--font-sm)', fontWeight: 500, color: 'var(--text-secondary)' }}>Category</label>
              <Select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as StockCategory })}
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </Select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)' }}>
              <label style={{ fontSize: 'var(--font-sm)', fontWeight: 500, color: 'var(--text-secondary)' }}>SKU / Barcode</label>
              <Input
                placeholder="Scan or enter SKU"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
              />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)' }}>
            <label style={{ fontSize: 'var(--font-sm)', fontWeight: 500, color: 'var(--text-secondary)' }}>Vendor / Brand</label>
            <Input
              placeholder="e.g. L'Oreal Professional"
              value={formData.vendor}
              onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
            />
          </div>
        </div>
      )
    },
    {
      id: 'stock',
      label: 'Stock & Pricing',
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
          <div style={{
            padding: 'var(--spacing-4)',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Current Stock
              </div>
              <div style={{ fontSize: 'var(--font-2xl)', fontWeight: 700, color: 'var(--text-primary)' }}>
                {formData.quantity}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
              <Button variant="tertiary" size="sm" onClick={() => setFormData({ ...formData, quantity: Math.max(0, (formData.quantity || 0) - 1) })}>- 1</Button>
              <Button variant="tertiary" size="sm" onClick={() => setFormData({ ...formData, quantity: (formData.quantity || 0) + 1 })}>+ 1</Button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)' }}>
              <label style={{ fontSize: 'var(--font-sm)', fontWeight: 500, color: 'var(--text-secondary)' }}>Reorder Level</label>
              <Input
                type="number"
                value={formData.reorderLevel}
                onChange={(e) => setFormData({ ...formData, reorderLevel: parseInt(e.target.value) })}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 'var(--spacing-2)' }}>
               {formData.quantity !== undefined && formData.reorderLevel !== undefined && formData.quantity <= formData.reorderLevel ? (
                 <Badge variant="warning">
                   Low Stock Alert
                 </Badge>
               ) : (
                 <Badge variant="success">Healthy</Badge>
               )}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)' }}>
              <label style={{ fontSize: 'var(--font-sm)', fontWeight: 500, color: 'var(--text-secondary)' }}>Cost Price ($)</label>
              <Input
                type="number"
                value={formData.costPrice}
                onChange={(e) => setFormData({ ...formData, costPrice: parseFloat(e.target.value) })}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-1)' }}>
              <label style={{ fontSize: 'var(--font-sm)', fontWeight: 500, color: 'var(--text-secondary)' }}>Retail Price ($)</label>
              <Input
                type="number"
                value={formData.retailPrice}
                onChange={(e) => setFormData({ ...formData, retailPrice: parseFloat(e.target.value) })}
                disabled={formData.category === 'Professional' || formData.category === 'Supplies'}
              />
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'history',
      label: 'History',
      content: (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'var(--spacing-12)',
          color: 'var(--text-tertiary)',
          textAlign: 'center',
          gap: 'var(--spacing-4)'
        }}>
          <History size={48} strokeWidth={1} style={{ opacity: 0.5 }} />
          <div>
            <p style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>Stock History Placeholder</p>
            <p style={{ fontSize: 'var(--font-sm)' }}>Logs for adjustments will appear here.</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <Drawer 
      isOpen={isOpen} 
      onClose={onClose} 
      title={item ? 'Edit Product' : 'Add New Product'}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)', height: '100%' }}>
        <div style={{ flex: 1 }}>
          <Tabs tabs={tabs} defaultTab="details" />
        </div>

        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          paddingTop: 'var(--spacing-6)',
          borderTop: '1px solid var(--border-light)',
          marginTop: 'auto'
        }}>
          {item && (
            <Button variant="ghost" style={{ color: 'var(--status-error-text)' }}>
              <Trash2 size={18} style={{ marginRight: 'var(--spacing-2)' }} />
              Delete
            </Button>
          )}
          <div style={{ display: 'flex', gap: 'var(--spacing-3)', marginLeft: 'auto' }}>
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button variant="primary" onClick={handleSave}>
              <Save size={18} style={{ marginRight: 'var(--spacing-2)' }} />
              {item ? 'Save Changes' : 'Add Product'}
            </Button>
          </div>
        </div>
      </div>
    </Drawer>
  );
}
