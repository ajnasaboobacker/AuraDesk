import { useState } from 'react';
import { Package, Search, Plus, Filter, Download, AlertTriangle, ArrowUpRight, BarChart3, Boxes } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';
import { InventoryTable, ProductDrawer } from './components';
import { MOCK_INVENTORY_ITEMS } from './mockData';
import type { InventoryItem, StockCategory } from './types';

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<StockCategory | 'All'>('All');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);

  // Filter items
  const filteredItems = MOCK_INVENTORY_ITEMS.filter(item => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.vendor.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const lowStockCount = MOCK_INVENTORY_ITEMS.filter(i => i.status === 'Low Stock' || i.status === 'Out of Stock').length;
  const totalValue = MOCK_INVENTORY_ITEMS.reduce((acc, curr) => acc + (curr.quantity * curr.costPrice), 0);

  const handleEdit = (item: InventoryItem) => {
    setSelectedItem(item);
    setIsDrawerOpen(true);
  };

  const handleAddNew = () => {
    setSelectedItem(null);
    setIsDrawerOpen(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)', paddingBottom: 'var(--spacing-8)' }}>
      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '0 var(--spacing-1)'
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-3xl)', fontWeight: 700, color: 'var(--text-primary)' }}>Inventory</h1>
          <p style={{ color: 'var(--text-tertiary)', marginTop: 'var(--spacing-1)' }}>
            Manage your salon supplies, professional products, and retail stock.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
          <Button variant="tertiary">
            <Download size={18} style={{ marginRight: 'var(--spacing-2)' }} />
            Export
          </Button>
          <Button variant="primary" onClick={handleAddNew}>
            <Plus size={18} style={{ marginRight: 'var(--spacing-2)' }} />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--spacing-6)' }}>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', fontWeight: 500 }}>Total Items</p>
              <h3 style={{ fontSize: 'var(--font-2xl)', fontWeight: 700, marginTop: 'var(--spacing-1)' }}>
                {MOCK_INVENTORY_ITEMS.length}
              </h3>
            </div>
            <div style={{ padding: 'var(--spacing-2)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', color: 'var(--primary-base)' }}>
              <Boxes size={20} />
            </div>
          </div>
          <div style={{ marginTop: 'var(--spacing-4)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-1)', color: 'var(--status-success-text)', fontSize: 'var(--font-xs)' }}>
            <ArrowUpRight size={14} />
            <span>+3 new items this month</span>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', fontWeight: 500 }}>Total Value (Cost)</p>
              <h3 style={{ fontSize: 'var(--font-2xl)', fontWeight: 700, marginTop: 'var(--spacing-1)' }}>
                ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </h3>
            </div>
            <div style={{ padding: 'var(--spacing-2)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', color: 'var(--status-success-text)' }}>
              <BarChart3 size={20} />
            </div>
          </div>
        </Card>

        <Card style={{ borderLeft: lowStockCount > 0 ? '4px solid var(--status-warning-base)' : 'none' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', fontWeight: 500 }}>Low Stock Alerts</p>
              <h3 style={{ fontSize: 'var(--font-2xl)', fontWeight: 700, marginTop: 'var(--spacing-1)', color: lowStockCount > 0 ? 'var(--status-warning-text)' : 'inherit' }}>
                {lowStockCount}
              </h3>
            </div>
            <div style={{ padding: 'var(--spacing-2)', backgroundColor: 'var(--status-warning-light)', borderRadius: 'var(--radius-md)', color: 'var(--status-warning-base)' }}>
              <AlertTriangle size={20} />
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', fontWeight: 500 }}>Vendor Count</p>
              <h3 style={{ fontSize: 'var(--font-2xl)', fontWeight: 700, marginTop: 'var(--spacing-1)' }}>
                {[...new Set(MOCK_INVENTORY_ITEMS.map(i => i.vendor))].length}
              </h3>
            </div>
            <div style={{ padding: 'var(--spacing-2)', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', color: 'var(--text-secondary)' }}>
              <Package size={20} />
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content Area */}
      <Card style={{ padding: 0 }}>
        <div style={{ 
          padding: 'var(--spacing-6)', 
          borderBottom: '1px solid var(--border-light)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 'var(--spacing-4)'
        }}>
          <div style={{ display: 'flex', gap: 'var(--spacing-2)', flex: 1 }}>
            <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
              <Search 
                size={18} 
                style={{ 
                  position: 'absolute', 
                  left: 'var(--spacing-3)', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--text-tertiary)'
                }} 
              />
              <Input 
                placeholder="Search products, SKU, or vendor..." 
                style={{ paddingLeft: 'var(--spacing-10)' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
              {(['All', 'Retail', 'Professional', 'Supplies'] as const).map((cat) => (
                <Button 
                  key={cat}
                  variant={categoryFilter === cat ? 'primary' : 'ghost'} 
                  size="sm"
                  onClick={() => setCategoryFilter(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
          <Button variant="tertiary" size="sm">
            <Filter size={16} style={{ marginRight: 'var(--spacing-2)' }} />
            Advanced Filters
          </Button>
        </div>

        {filteredItems.length > 0 ? (
          <InventoryTable items={filteredItems} onEdit={handleEdit} />
        ) : (
          <div style={{ padding: 'var(--spacing-20)', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-tertiary)' }}>No products found matching your filters.</p>
            <Button variant="ghost" onClick={() => { setSearchQuery(''); setCategoryFilter('All'); }} style={{ marginTop: 'var(--spacing-4)' }}>
              Clear all filters
            </Button>
          </div>
        )}
      </Card>

      <ProductDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        item={selectedItem}
      />
    </div>
  );
}
