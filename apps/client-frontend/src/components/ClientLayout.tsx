import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function ClientLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <header
        style={{
          backgroundColor: '#2563eb',
          color: 'white',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: '20px' }}>Client Portal</h1>
          <p style={{ margin: 0, fontSize: '14px' }}>Welcome back, {user?.name}</p>
        </div>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <NavLink
            to="/"
            end
            style={({ isActive }) => ({
              color: 'white',
              textDecoration: isActive ? 'underline' : 'none',
            })}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/invoices"
            style={({ isActive }) => ({
              color: 'white',
              textDecoration: isActive ? 'underline' : 'none',
            })}
          >
            Invoices
          </NavLink>
          <NavLink
            to="/profile"
            style={({ isActive }) => ({
              color: 'white',
              textDecoration: isActive ? 'underline' : 'none',
            })}
          >
            Profile
          </NavLink>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              borderRadius: '9999px',
              padding: '8px 16px',
            }}
          >
            Sign out
          </button>
        </nav>
      </header>
      <main style={{ flex: 1, padding: '32px', background: '#f8fafc' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
