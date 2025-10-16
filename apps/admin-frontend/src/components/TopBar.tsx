interface TopBarProps {
  userName: string;
  onSignOut: () => void;
}

export function TopBar({ userName, onSignOut }: TopBarProps) {
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 24px',
        backgroundColor: '#fff',
        borderBottom: '1px solid #e2e8f0',
      }}
    >
      <div>
        <h2 style={{ margin: 0, fontSize: '18px', color: '#1f2937' }}>Admin Dashboard</h2>
        <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>Automated invoicing overview</p>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{ color: '#334155' }}>{userName}</span>
        <button
          type="button"
          onClick={onSignOut}
          style={{
            backgroundColor: '#ef4444',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            padding: '8px 16px',
          }}
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
