import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { ToastProvider } from '../ui/Toast';

export default function AppLayout() {
  return (
    <ToastProvider>
      <div className="layout-container">
        <Sidebar />
        <main className="layout-main">
          <Header />
          <div className="layout-content" style={{ display: 'flex', flexDirection: 'column' }}>
            <Outlet />
          </div>
        </main>
      </div>
    </ToastProvider>
  );
}
