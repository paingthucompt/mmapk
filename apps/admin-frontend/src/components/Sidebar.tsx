import { NavLink } from 'react-router-dom';

interface SidebarProps {
  items: Array<{ to: string; label: string }>;
}

export function Sidebar({ items }: SidebarProps) {
  return (
    <aside
      style={{
        backgroundColor: '#0f172a',
        color: 'white',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}
    >
      <h1 style={{ fontSize: '20px', margin: 0, fontWeight: 700 }}>Payout Admin</h1>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '24px' }}>
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            style={({ isActive }) => ({
              padding: '10px 14px',
              borderRadius: '8px',
              backgroundColor: isActive ? '#1e293b' : 'transparent',
              color: 'white',
            })}
            end={item.to === '/'}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
