import aboutRaw from '@docs/about-us.md?raw';
import privacyRaw from '@docs/privacy-policy.md?raw';
import contactRaw from '@docs/contact-us.md?raw';
import payoutPracticesRaw from '@docs/articles/payout-automation-best-practices.md?raw';

export const aboutContent = aboutRaw;
export const privacyContent = privacyRaw;
export const contactContent = contactRaw;

export const guideArticles = [
  {
    slug: 'payout-automation-best-practices',
    title: 'Payout Automation Best Practices',
    summary:
      'How we structure creator onboarding, exchange-rate monitoring, and automated Invoice generation for consistent, audit-ready payouts.',
    markdown: payoutPracticesRaw,
  },
];

export const featureHighlights = [
  {
    title: 'Automated Multi-Currency Payouts',
    description:
      'BillShin calculates USD, THB, and MMK settlements in seconds. Our payout engine applies each client’s deductions and exports reconciled ledgers for finance teams.',
  },
  {
    title: 'Audit Trails Built-In',
    description:
      'Every user action, invoice, and password reset is captured in the AuditLog so compliance teams always know who updated what and when.',
  },
  {
    title: 'Creator & Admin Portals',
    description:
      'Clients review invoices, download PDFs, and manage invite approvals while admins orchestrate exchange rates, payouts, and reporting from a single dashboard.',
  },
];

export const testimonials = [
  {
    quote:
      '“We cut monthly payout preparation from three days to under two hours. Finance signs off faster because invoices and audit logs are already packaged.”',
    author: 'Sai Khant, Finance Lead – Creator Collective MM',
  },
  {
    quote:
      '“Our Thailand agency can finally reconcile USD to THB and MMK without spreadsheets breaking. Clients love the self-serve portal.”',
    author: 'Gade Tan, Operations Director – BKK Talent Lab',
  },
];
