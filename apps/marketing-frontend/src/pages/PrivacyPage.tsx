import { MarkdownContent } from '../components/MarkdownContent';
import { privacyContent } from '../data/resources';

export function PrivacyPage() {
  return (
    <section style={{ display: 'grid', gap: '24px' }}>
      <header>
        <h1 style={{ margin: 0, fontSize: '36px', color: '#0f172a' }}>Privacy Policy</h1>
        <p style={{ margin: '8px 0 0 0', color: '#475569' }}>
          Updated for our automated payout & invoicing platform. This policy explains how we handle creator data,
          invoices, and system audit logs.
        </p>
      </header>
      <MarkdownContent markdown={privacyContent} />
    </section>
  );
}
