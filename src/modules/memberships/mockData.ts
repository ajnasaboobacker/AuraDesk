import type { Membership, Package } from './types';

export const MOCK_MEMBERSHIPS: Membership[] = [
  {
    id: 'mem-1',
    name: 'The Glow Club',
    slug: 'glow-club',
    price: 99,
    frequency: 'Monthly',
    status: 'Active',
    description: 'Perfect for regular maintenance. Includes monthly treatments and exclusive discounts.',
    color: '#D4AF37', // Gold
    activeMemberCount: 124,
    isPopular: true,
    benefits: [
      { id: 'b1', type: 'ServiceCredit', description: '1x Hydrating Facial or Swedish Massage', value: 1, serviceIds: ['svc-8', 'svc-11'] },
      { id: 'b2', type: 'PercentageDiscount', description: '15% off all other services', value: 15 },
      { id: 'b3', type: 'RetailDiscount', description: '10% off retail products', value: 10 },
      { id: 'b4', type: 'PriorityBooking', description: 'Priority online booking access' },
    ],
  },
  {
    id: 'mem-2',
    name: 'VVIP Elite',
    slug: 'vvip-elite',
    price: 249,
    frequency: 'Monthly',
    status: 'Active',
    description: 'The ultimate luxury experience. Full access and premium perks for our most valued clients.',
    color: '#1A1A1A', // Dark / Velvet
    activeMemberCount: 45,
    benefits: [
      { id: 'b5', type: 'ServiceCredit', description: '2x Premium Services per month', value: 2 },
      { id: 'b6', type: 'PercentageDiscount', description: '25% off all other services', value: 25 },
      { id: 'b7', type: 'RetailDiscount', description: '20% off retail products', value: 20 },
      { id: 'b8', type: 'FreeAddon', description: 'Free add-on with every service' },
      { id: 'b9', type: 'PriorityBooking', description: 'Guaranteed 24h booking' },
    ],
  },
  {
    id: 'mem-3',
    name: 'Essential Beauty',
    slug: 'essential-beauty',
    price: 49,
    frequency: 'Monthly',
    status: 'Active',
    description: 'Consistent care at an accessible price point.',
    color: '#8E9AAF', // Cool Slate
    activeMemberCount: 182,
    benefits: [
      { id: 'b10', type: 'PercentageDiscount', description: '10% off all hair & nail services', value: 10, serviceIds: ['hair', 'nails'] },
      { id: 'b11', type: 'FreeAddon', description: 'Free paraffin treatment with any manicure' },
    ],
  },
];

export const MOCK_PACKAGES: Package[] = [
  {
    id: 'pkg-1',
    name: 'Bridal Glow Countdown',
    slug: 'bridal-glow',
    price: 450,
    retailValue: 580,
    status: 'Active',
    description: 'Complete 3-month preparation for your big day.',
    color: '#F9EBEA', // Soft Rose
    soldCount: 32,
    expiresInMonths: 6,
    services: [
      { serviceId: 'svc-8', quantity: 3 }, // Facials
      { serviceId: 'svc-9', quantity: 1 }, // Peel
      { serviceId: 'svc-13', quantity: 1 }, // Trial
    ],
  },
  {
    id: 'pkg-2',
    name: '5-Session Manicure Pack',
    slug: 'mani-pack-5',
    price: 175,
    retailValue: 225,
    status: 'Active',
    description: 'Prepay for 5 gel manicures and save $50.',
    color: '#E8F6F3', // Mint
    soldCount: 89,
    expiresInMonths: 12,
    services: [
      { serviceId: 'svc-5', quantity: 5 },
    ],
  },
  {
    id: 'pkg-3',
    name: 'Massage Bundle',
    slug: 'massage-bundle',
    price: 400,
    retailValue: 500,
    status: 'Active',
    description: '5 Swedish massages for the price of 4.',
    color: '#FDF2E9', // Warm Sand
    soldCount: 54,
    expiresInMonths: 24,
    services: [
      { serviceId: 'svc-11', quantity: 5 },
    ],
  },
];
