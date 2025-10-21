import { Link } from 'react-router-dom';
import { guideArticles } from '../data/resources';

export function GuidesPage() {
  return (
    <div style={{ display: 'grid', gap: '32px' }}>
      <section style={{ display: 'grid', gap: '12px' }}>
        <h1 style={{ margin: 0, fontSize: '36px', color: '#0f172a' }}>Guides & Playbooks</h1>
        <p style={{ margin: 0, color: '#475569', maxWidth: '720px' }}>
          Deep-dives covering payout automation, compliance checklists, and growth frameworks for creator agencies in
          Southeast Asia.
        </p>
      </section>
      <div style={{ display: 'grid', gap: '18px' }}>
        {guideArticles.map((article) => (
          <Link
            key={article.slug}
            to={article.slug}
            style={{
              textDecoration: 'none',
              background: '#fff',
              borderRadius: '16px',
              padding: '24px',
              color: '#0f172a',
              boxShadow: '0 18px 40px rgba(148,163,184,0.16)',
            }}
          >
            <h2 style={{ margin: '0 0 8px 0' }}>{article.title}</h2>
            <p style={{ margin: 0, color: '#475569' }}>{article.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
