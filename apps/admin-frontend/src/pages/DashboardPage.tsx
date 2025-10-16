import { useQuery } from '@tanstack/react-query';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { api } from '../api/client';
import { useMemo } from 'react';

interface DashboardResponse {
  dashboard: {
    totalPayoutThb: number;
    totalDeductions: number;
    clients: Array<{
      id: number;
      name: string;
      preferredCurrency: 'THB' | 'MMK';
      invoices: Array<{ totalAmount: number; currency: 'THB' | 'MMK' }>;
    }>;
  };
}

export function DashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['adminDashboard'],
    queryFn: async () => {
      const response = await api.get<DashboardResponse>('/dashboard/admin');
      return response.data.dashboard;
    },
  });

  const chartData = useMemo(
    () =>
      data?.clients.map((client) => ({
        name: client.name,
        amount: client.invoices.reduce((sum, invoice) => sum + Number(invoice.totalAmount), 0),
      })) ?? [],
    [data]
  );

  if (isLoading) return <p>Loading dashboard...</p>;

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      <section style={{ display: 'flex', gap: '24px' }}>
        <StatCard title="Total Payout (THB)" value={data?.totalPayoutThb ?? 0} />
        <StatCard title="Total Deductions" value={data?.totalDeductions ?? 0} />
        <StatCard title="Clients" value={data?.clients.length ?? 0} />
      </section>
      <section style={{ background: '#fff', padding: '16px 24px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>Client wise totals</h3>
        <div style={{ width: '100%', height: 320 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <XAxis dataKey="name" hide={chartData.length > 5} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <div style={{
      flex: 1,
      backgroundColor: '#fff',
      borderRadius: '12px',
      padding: '16px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
    }}>
      <span style={{ color: '#64748b', fontSize: '14px' }}>{title}</span>
      <strong style={{ fontSize: '24px', color: '#1e293b' }}>{value.toLocaleString()}</strong>
    </div>
  );
}
