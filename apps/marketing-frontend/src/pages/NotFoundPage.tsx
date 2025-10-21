export function NotFoundPage() {
  return (
    <div
      style={{
        background: '#fff',
        borderRadius: '20px',
        padding: '48px',
        textAlign: 'center',
        boxShadow: '0 24px 50px rgba(15,23,42,0.12)',
      }}
    >
      <h1 style={{ marginTop: 0, fontSize: '42px', color: '#0f172a' }}>Page not found</h1>
      <p style={{ fontSize: '18px', color: '#475569', marginBottom: '24px' }}>
        The page you’re looking for may have moved. Head back to the homepage to explore payouts, guides, and
        resources.
      </p>
      <a
        href="/"
        style={{
          padding: '14px 28px',
          borderRadius: '12px',
          background: '#2563eb',
          color: '#fff',
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        Return home
      </a>
    </div>
  );
}
