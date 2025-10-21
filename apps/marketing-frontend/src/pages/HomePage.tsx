import { Link } from 'react-router-dom';
import { featureHighlights, guideArticles, testimonials } from '../data/resources';

export function HomePage() {
  return (
    <div style={{ display: 'grid', gap: '64px' }}>
      <section
        style={{
          display: 'grid',
          gap: '24px',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'grid', gap: '18px' }}>
          <span
            style={{
              display: 'inline-block',
              padding: '6px 14px',
              borderRadius: '999px',
              backgroundColor: '#e0f2fe',
              color: '#0369a1',
              fontWeight: 600,
              maxWidth: 'fit-content',
            }}
          >
            Automated payouts for SEA creator networks
          </span>
          <h1 style={{ margin: 0, fontSize: '44px', lineHeight: 1.1, color: '#0f172a' }}>
            Collect platform data, calculate conversions, and send invoices in one workflow.
          </h1>
          <p style={{ margin: 0, fontSize: '18px', color: '#334155' }}>
            BillShin streamlines multi-currency payouts for agencies operating across Thailand and Myanmar. Exchange
            rates, deductions, invoices, and audit logs live in a single suite—no more brittle spreadsheets.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href="/admin/login"
              style={{
                padding: '14px 24px',
                borderRadius: '12px',
                background: '#2563eb',
                color: '#fff',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Launch Admin Portal
            </a>
            <a
              href="/client/login"
              style={{
                padding: '14px 24px',
                borderRadius: '12px',
                border: '1px solid #2563eb',
                color: '#2563eb',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Client Sign-In
            </a>
            <a
              href="https://mmapkdownload.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '14px 24px',
                borderRadius: '12px',
                border: '1px solid #0f172a',
                color: '#0f172a',
                fontWeight: 600,
                textDecoration: 'none',
                background: '#fff',
              }}
            >
              Visit MMAPKDownload
            </a>
          </div>
        </div>
        <div
          style={{
            background: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
            color: '#fff',
            borderRadius: '24px',
            padding: '32px',
            boxShadow: '0 30px 80px rgba(37,99,235,0.25)',
            display: 'grid',
            gap: '18px',
          }}
        >
          <div>
            <p style={{ margin: 0, opacity: 0.85 }}>Featured metrics</p>
            <h2 style={{ margin: '6px 0', fontSize: '38px' }}>4.2M THB</h2>
            <p style={{ margin: 0 }}>processed in automated payouts last quarter.</p>
          </div>
          <div>
            <p style={{ margin: 0, opacity: 0.85 }}>Cross-border continuity</p>
            <p style={{ margin: '6px 0 0 0' }}>
              USD → THB → MMK conversions, creator statements, and PDF invoices are generated instantly with our
              exchange-rate snapshots.
            </p>
          </div>
          <div>
            <p style={{ margin: 0, opacity: 0.85 }}>Audit-ready by design</p>
            <p style={{ margin: '6px 0 0 0' }}>
              Every payout, password reset, and client approval enters the AuditLog with who, what, and when.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2 style={{ marginTop: 0, fontSize: '32px', color: '#0f172a' }}>Why teams choose BillShin</h2>
        <div
          style={{
            display: 'grid',
            gap: '18px',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          }}
        >
          {featureHighlights.map((feature) => (
            <div
              key={feature.title}
              style={{
                background: '#fff',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 12px 30px rgba(15,23,42,0.05)',
              }}
            >
              <h3 style={{ marginTop: 0, marginBottom: '12px' }}>{feature.title}</h3>
              <p style={{ margin: 0, color: '#475569' }}>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          background: '#0f172a',
          color: '#e2e8f0',
          borderRadius: '24px',
          padding: '48px',
          display: 'grid',
          gap: '24px',
        }}
      >
        <h2 style={{ margin: 0, fontSize: '30px', color: '#fff' }}>Partner testimonials</h2>
        <div style={{ display: 'grid', gap: '18px', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {testimonials.map((testimonial) => (
            <blockquote
              key={testimonial.author}
              style={{
                margin: 0,
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '18px',
                padding: '24px',
                lineHeight: 1.6,
              }}
            >
              <p style={{ fontSize: '17px', margin: 0 }}>{testimonial.quote}</p>
              <footer style={{ marginTop: '12px', fontWeight: 600, color: '#93c5fd' }}>{testimonial.author}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section style={{ display: 'grid', gap: '18px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <h2 style={{ margin: 0, fontSize: '32px', color: '#0f172a' }}>Latest guides</h2>
          <Link to="/guides" style={{ color: '#2563eb', fontWeight: 600 }}>
            View all resources →
          </Link>
        </div>
        <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {guideArticles.map((article) => (
            <Link
              key={article.slug}
              to={`/guides/${article.slug}`}
              style={{
                textDecoration: 'none',
                background: '#fff',
                borderRadius: '16px',
                padding: '24px',
                color: '#0f172a',
                boxShadow: '0 12px 30px rgba(148,163,184,0.18)',
              }}
            >
              <h3 style={{ marginTop: 0, marginBottom: '8px' }}>{article.title}</h3>
              <p style={{ margin: 0, color: '#475569' }}>{article.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section
        style={{
          background: '#fff',
          borderRadius: '24px',
          padding: '36px',
          display: 'grid',
          gap: '16px',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(148,163,184,0.2)',
        }}
      >
        <h2 style={{ margin: 0, fontSize: '30px', color: '#0f172a' }}>Ready to modernize your payout stack?</h2>
        <p style={{ margin: 0, color: '#475569', maxWidth: '640px', justifySelf: 'center' }}>
          Book a quick walkthrough of BillShin to see how agencies across Bangkok and Yangon streamline creator
          operations without fragile spreadsheets.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="mailto:sales@billshin.app"
            style={{
              padding: '14px 24px',
              borderRadius: '12px',
              background: '#2563eb',
              color: '#fff',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Talk to sales
          </a>
          <Link
            to="/contact"
            style={{
              padding: '14px 24px',
              borderRadius: '12px',
              border: '1px solid #2563eb',
              color: '#2563eb',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Contact support
          </Link>
        </div>
      </section>
    </div>
  );
}
