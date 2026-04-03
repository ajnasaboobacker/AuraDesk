import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import PlaceholderPage from './pages/PlaceholderPage';
import BookingsPage from './modules/bookings/BookingsPage';
import ClientsListPage from './modules/clients/ClientsListPage';
import ClientProfilePage from './modules/clients/ClientProfilePage';
import ServicesPage from './modules/services/ServicesPage';
import StaffListPage from './modules/staff/StaffListPage';
import StaffProfilePage from './modules/staff/StaffProfilePage';
import MembershipsPage from './modules/memberships/MembershipsPage';
import BillingPage from './modules/billing/BillingPage';
import ReportsPage from './modules/reports/ReportsPage';
import InventoryPage from './modules/inventory/InventoryPage';
import MarketingPage from './modules/marketing/MarketingPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<PlaceholderPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="clients" element={<ClientsListPage />} />
        <Route path="clients/:id" element={<ClientProfilePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="staff" element={<StaffListPage />} />
        <Route path="staff/:id" element={<StaffProfilePage />} />
        <Route path="memberships" element={<MembershipsPage />} />
        <Route path="billing" element={<BillingPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="marketing" element={<MarketingPage />} />
        <Route path="settings" element={<PlaceholderPage />} />
      </Route>
    </Routes>
  );
}
