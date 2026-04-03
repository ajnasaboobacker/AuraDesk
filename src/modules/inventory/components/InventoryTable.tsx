
import { Edit2, MoreVertical, AlertCircle, ShoppingCart } from 'lucide-react';
import type { InventoryItem } from '../types';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../../components/ui/Table';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';

interface InventoryTableProps {
  items: InventoryItem[];
  onEdit: (item: InventoryItem) => void;
}

export default function InventoryTable({ items, onEdit }: InventoryTableProps) {
  const getStatusVariant = (status: string): 'success' | 'warning' | 'danger' | 'neutral' => {
    switch (status) {
      case 'In Stock': return 'success';
      case 'Low Stock': return 'warning';
      case 'Out of Stock': return 'danger';
      default: return 'neutral';
    }
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product Name</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>SKU</TableHead>
          <TableHead>Quantity</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Vendor</TableHead>
          <TableHead>Cost</TableHead>
          <TableHead style={{ textAlign: 'right' }}>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {items.map((item) => (
          <TableRow key={item.id}>
            <TableCell>
              <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{item.name}</div>
              <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{item.sku}</div>
            </TableCell>
            <TableCell>
              <Badge variant="neutral">{item.category}</Badge>
            </TableCell>
            <TableCell style={{ fontFamily: 'monospace', fontSize: 'var(--font-xs)' }}>
              {item.sku}
            </TableCell>
            <TableCell>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
                {item.quantity}
                {item.quantity <= item.reorderLevel && (
                  <AlertCircle size={14} style={{ color: 'var(--status-warning-text)' }} />
                )}
              </div>
            </TableCell>
            <TableCell>
              <Badge variant={getStatusVariant(item.status)}>{item.status}</Badge>
            </TableCell>
            <TableCell style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
              {item.vendor}
            </TableCell>
            <TableCell style={{ fontWeight: 500 }}>
              ${item.costPrice.toFixed(2)}
            </TableCell>
            <TableCell style={{ textAlign: 'right' }}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--spacing-1)' }}>
                {item.status !== 'In Stock' && (
                  <Button variant="ghost" size="sm" title="Reorder">
                    <ShoppingCart size={14} />
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => onEdit(item)}>
                  <Edit2 size={14} />
                </Button>
                <Button variant="ghost" size="sm">
                  <MoreVertical size={14} />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
