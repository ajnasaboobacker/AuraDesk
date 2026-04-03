export type ServiceCategory =
  | 'Hair'
  | 'Nails'
  | 'Skin'
  | 'Makeup'
  | 'Spa'
  | 'Massage'
  | 'Bridal';

export type ServiceStatus = 'Active' | 'Inactive';

export interface ServiceAddon {
  id: string;
  name: string;
  price: number;
  duration: number; // minutes
}

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  duration: number;       // minutes
  price: number;
  discountedPrice?: number;
  assignedStaffIds: string[];
  addons: ServiceAddon[];
  onlineBooking: boolean;
  status: ServiceStatus;
  color: string;          // CSS color for the category accent
}
