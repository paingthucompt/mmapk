import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';

export function AdminLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', minHeight: '100vh' }}>
      <Sidebar
        items={[
          { to: '/', label: 'Dashboard' },
          { to: '/users', label: 'Users' },
          { to: '/clients', label: 'Clients' },
          { to: '/payouts', label: 'Payout Upload' },
          { to: '/exchange-rates', label: 'Exchange Rates' },
          { to: '/invoices', label: 'Invoices' },
          { to: '/audit-logs', label: 'Audit Logs' },
        ]}
      />
      <main style={{ background: '#f1f5f9', minHeight: '100vh' }}>
        <TopBar
          userName={user?.name ?? ''}
          onSignOut={() => {
            logout();
            navigate('/login');
          }}
        />
        <div style={{ padding: '24px' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
