import { MarkdownContent } from '../components/MarkdownContent';
import { contactContent } from '../data/resources';

export function ContactPage() {
  return (
    <section style={{ display: 'grid', gap: '24px' }}>
      <header style={{ display: 'grid', gap: '10px' }}>
        <h1 style={{ margin: 0, fontSize: '36px', color: '#0f172a' }}>Contact BillShin</h1>
        <p style={{ margin: 0, color: '#475569', maxWidth: '640px' }}>
          We respond within one business day for product walk-throughs, integration support, and compliance
          questionnaires. Email <a href="mailto:support@billshin.app">support@billshin.app</a> or use the form below.
        </p>
      </header>
      <MarkdownContent markdown={contactContent} />
    </section>
  );
}
