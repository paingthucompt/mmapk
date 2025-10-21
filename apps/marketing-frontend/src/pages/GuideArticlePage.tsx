import { useParams } from 'react-router-dom';
import { MarkdownContent } from '../components/MarkdownContent';
import { guideArticles } from '../data/resources';

export function GuideArticlePage() {
  const params = useParams<{ slug: string }>();
  const article = guideArticles.find((item) => item.slug === params.slug);

  if (!article) {
    return (
      <div style={{ background: '#fff', borderRadius: '16px', padding: '32px' }}>
        <h2 style={{ marginTop: 0 }}>Guide not found</h2>
        <p>
          We could not locate the requested guide. Please return to the{' '}
          <a href="/guides" style={{ color: '#2563eb' }}>
            guides overview
          </a>{' '}
          to explore our latest resources.
        </p>
      </div>
    );
  }

  return (
    <article style={{ background: '#fff', borderRadius: '18px', padding: '32px', boxShadow: '0 24px 50px rgba(15,23,42,0.14)' }}>
      <header style={{ display: 'grid', gap: '10px', marginBottom: '24px' }}>
        <span style={{ color: '#2563eb', fontWeight: 600 }}>BillShin Guides</span>
        <h1 style={{ margin: 0, fontSize: '34px', color: '#0f172a' }}>{article.title}</h1>
        <p style={{ margin: 0, color: '#475569' }}>{article.summary}</p>
      </header>
      <MarkdownContent markdown={article.markdown} />
    </article>
  );
}
