import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

interface DashboardResponse {
  dashboard: {
    payouts: Array<{ id: number; payoutMonth: string; convertedThbAmount: number }>;
    invoices: Array<{ id: number; invoiceNumber: string; totalAmount: number; currency: 'THB' | 'MMK' }>;
  };
}

export function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['clientDashboard'],
    queryFn: async () => {
      const response = await api.get<DashboardResponse>('/dashboard/client');
      return response.data.dashboard;
    },
  });

  if (isLoading) return <p>Loading dashboard...</p>;

  const payouts = data?.payouts ?? [];
  const invoices = data?.invoices ?? [];

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      <section style={cardStyle}>
        <h3 style={cardTitle}>Recent payouts</h3>
        <ul style={listStyle}>
          {payouts.map((payout) => (
            <li key={payout.id} style={listItemStyle}>
              <span>{new Date(payout.payoutMonth).toLocaleDateString()}</span>
              <span>{Number(payout.convertedThbAmount).toLocaleString()} THB</span>
            </li>
          ))}
        </ul>
      </section>
      <section style={cardStyle}>
        <h3 style={cardTitle}>Latest invoices</h3>
        <ul style={listStyle}>
          {invoices.map((invoice) => (
            <li key={invoice.id} style={listItemStyle}>
              <span>{invoice.invoiceNumber}</span>
              <span>
                {Number(invoice.totalAmount).toLocaleString()} {invoice.currency}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  background: '#fff',
  padding: '24px',
  borderRadius: '12px',
};

const cardTitle: React.CSSProperties = {
  marginTop: 0,
  marginBottom: '16px',
};

const listStyle: React.CSSProperties = {
  listStyle: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

const listItemStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '14px',
};
