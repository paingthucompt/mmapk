import { NavLink } from 'react-router-dom';

const navLinkStyle: React.CSSProperties = {
  textDecoration: 'none',
  fontWeight: 500,
  color: '#0f172a',
};

const activeStyle: React.CSSProperties = {
  color: '#2563eb',
};

export function Header() {
  return (
    <header
      style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px',
        }}
      >
        <NavLink to="/" style={{ ...navLinkStyle, fontSize: '20px', fontWeight: 700 }}>
          BillShin Platform
        </NavLink>
        <nav style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
          <NavLink to="/" end style={({ isActive }) => ({ ...navLinkStyle, ...(isActive ? activeStyle : {}) })}>
            Home
          </NavLink>
          <NavLink to="/about" style={({ isActive }) => ({ ...navLinkStyle, ...(isActive ? activeStyle : {}) })}>
            About Us
          </NavLink>
          <NavLink to="/guides" style={({ isActive }) => ({ ...navLinkStyle, ...(isActive ? activeStyle : {}) })}>
            Guides
          </NavLink>
          <NavLink to="/contact" style={({ isActive }) => ({ ...navLinkStyle, ...(isActive ? activeStyle : {}) })}>
            Contact
          </NavLink>
          <NavLink to="/privacy" style={({ isActive }) => ({ ...navLinkStyle, ...(isActive ? activeStyle : {}) })}>
            Privacy
          </NavLink>
          <a
            href="https://mmapkdownload.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...navLinkStyle }}
          >
            MMAPKDownload
          </a>
          <a
            href="/admin/login"
            style={{
              ...navLinkStyle,
              backgroundColor: '#2563eb',
              color: '#ffffff',
              padding: '10px 18px',
              borderRadius: '999px',
              boxShadow: '0 4px 12px rgba(37,99,235,0.15)',
            }}
          >
            Client Login
          </a>
        </nav>
      </div>
    </header>
  );
}
