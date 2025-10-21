import { MarkdownContent } from '../components/MarkdownContent';
import { aboutContent } from '../data/resources';

export function AboutPage() {
  return (
    <section style={{ display: 'grid', gap: '24px' }}>
      <header style={{ display: 'grid', gap: '12px' }}>
        <h1 style={{ margin: 0, fontSize: '38px', color: '#0f172a' }}>About BillShin</h1>
        <p style={{ margin: 0, fontSize: '18px', color: '#475569', maxWidth: '720px' }}>
          We are a product and operations team focused on making cross-border creator payouts transparent, compliant,
          and lightning fast for agencies in Thailand and Myanmar.
        </p>
      </header>
      <MarkdownContent markdown={aboutContent} />
    </section>
  );
}
