export function Footer() {
  return (
    <footer style={{ backgroundColor: '#0f172a', color: '#e2e8f0' }}>
      <div
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '48px 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '32px',
        }}
      >
        <div>
          <h3 style={{ marginTop: 0, color: '#fff' }}>BillShin Platform</h3>
          <p style={{ marginBottom: '12px' }}>
            Automated payouts, multi-currency invoicing, and audit-ready workflows tailored for creator networks in
            Southeast Asia.
          </p>
          <a href="mailto:support@billshin.app" style={{ color: '#93c5fd', textDecoration: 'none', fontWeight: 500 }}>
            support@billshin.app
          </a>
        </div>
        <div>
          <h4 style={{ marginTop: 0, color: '#fff' }}>Quick Links</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '10px' }}>
            <li>
              <a href="/" style={linkStyle}>
                Home
              </a>
            </li>
            <li>
              <a href="/about" style={linkStyle}>
                About Us
              </a>
            </li>
            <li>
              <a href="/guides" style={linkStyle}>
                Guides
              </a>
            </li>
            <li>
              <a href="/privacy" style={linkStyle}>
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/contact" style={linkStyle}>
                Contact
              </a>
            </li>
            <li>
              <a href="https://mmapkdownload.com/" target="_blank" rel="noopener noreferrer" style={linkStyle}>
                MMAPKDownload.com
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4 style={{ marginTop: 0, color: '#fff' }}>Stay in the loop</h4>
          <p style={{ marginBottom: '12px' }}>
            Subscribe for release notes, automation tips, and compliance updates straight to your inbox.
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              alert('Thanks for subscribing!'); // placeholder
            }}
            style={{ display: 'flex', gap: '8px' }}
          >
            <input
              type="email"
              required
              placeholder="you@example.com"
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.25)',
                background: 'rgba(15,23,42,0.6)',
                color: '#fff',
              }}
            />
            <button
              type="submit"
              style={{
                padding: '10px 18px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: '#2563eb',
                color: '#fff',
                fontWeight: 600,
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(148,163,184,0.25)', padding: '16px 24px', textAlign: 'center' }}>
        <small>© {new Date().getFullYear()} BillShin Platform. All rights reserved.</small>
      </div>
    </footer>
  );
}

const linkStyle: React.CSSProperties = {
  color: '#cbd5f5',
  textDecoration: 'none',
};
