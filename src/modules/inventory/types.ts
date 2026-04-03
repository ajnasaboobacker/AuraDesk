
export type StockCategory = 'Retail' | 'Professional' | 'Supplies' | 'Equipment';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface InventoryItem {
  id: string;
  name: string;
  category: StockCategory;
  quantity: number;
  reorderLevel: number;
  vendor: string;
  costPrice: number;
  retailPrice?: number;
  status: StockStatus;
  sku: string;
  lastRestocked: string;
}

export interface StockMovement {
  id: string;
  itemId: string;
  type: 'In' | 'Out' | 'Adjustment';
  quantity: number;
  reason: string;
  date: string;
  performedBy: string;
}
