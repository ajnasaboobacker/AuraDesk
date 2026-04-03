
export type MembershipFrequency = 'Monthly' | 'Quarterly' | 'Yearly';

export interface MembershipBenefit {
  id: string;
  type: 'ServiceCredit' | 'PercentageDiscount' | 'PriorityBooking' | 'FreeAddon' | 'RetailDiscount';
  description: string;
  value?: number; // e.g. 2 for credits, 15 for discount percentage
  serviceIds?: string[]; // Specific services this benefit applies to
}

export interface Membership {
  id: string;
  name: string;
  slug: string;
  price: number;
  frequency: MembershipFrequency;
  status: 'Active' | 'Archived' | 'Draft';
  description: string;
  benefits: MembershipBenefit[];
  color: string; // Theme color for the card
  activeMemberCount: number;
  isPopular?: boolean;
}

export interface Package {
  id: string;
  name: string;
  slug: string;
  price: number;
  retailValue: number; // For "You Save $X" display
  status: 'Active' | 'Archived' | 'Draft';
  description: string;
  services: {
    serviceId: string;
    quantity: number;
  }[];
  expiresInMonths?: number;
  soldCount: number;
  color: string;
}

export interface ClientSubscription {
  id: string;
  clientId: string;
  type: 'Membership' | 'Package';
  planId: string;
  startDate: Date;
  nextBillingDate?: Date;
  status: 'Active' | 'Cancelled' | 'Expired';
  remainingCredits?: {
    serviceId: string;
    count: number;
  }[];
}
