import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '../api/client';

interface Invoice {
  id: number;
  invoiceNumber: string;
  issueDate: string;
  currency: 'THB' | 'MMK';
  totalAmount: number;
  status: string;
  client: { name: string };
}

export function InvoiceCenterPage() {
  const queryClient = useQueryClient();
  const [billingMonth, setBillingMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const { data, isLoading } = useQuery({
    queryKey: ['invoices'],
    queryFn: async () => {
      const response = await api.get<{ invoices: Invoice[] }>('/invoices');
      return response.data.invoices;
    },
  });

  const generateMutation = useMutation({
    mutationFn: async () => {
      await api.post('/invoices/generate', { billingMonth });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
    },
  });

  const downloadMutation = useMutation({
    mutationFn: async (invoice: Invoice) => {
      const response = await api.get(`/invoices/${invoice.id}/pdf`, { responseType: 'blob' });
      return { blob: response.data, invoice };
    },
    onSuccess: ({ blob, invoice }) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${invoice.invoiceNumber}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    },
  });

  if (isLoading) return <p>Loading invoices...</p>;

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>Generate monthly invoices</h3>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            Billing month
            <input type="month" value={billingMonth} onChange={(event) => setBillingMonth(event.target.value)} />
          </label>
          <button style={primaryButtonStyle} type="button" onClick={() => generateMutation.mutate()}>
            {generateMutation.isPending ? 'Generating...' : 'Generate invoices'}
          </button>
        </div>
      </section>
      <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>Invoice history</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <th>Invoice #</th>
              <th>Client</th>
              <th>Issue date</th>
              <th>Total</th>
              <th>Status</th>
              <th>PDF</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((invoice) => (
              <tr key={invoice.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td>{invoice.invoiceNumber}</td>
                <td>{invoice.client.name}</td>
                <td>{invoice.issueDate.slice(0, 10)}</td>
                <td>
                  {invoice.totalAmount.toLocaleString()} {invoice.currency}
                </td>
                <td>{invoice.status}</td>
                <td>
                  <button
                    type="button"
                    style={linkButtonStyle}
                    onClick={() => downloadMutation.mutate(invoice)}
                    disabled={downloadMutation.isPending}
                  >
                    {downloadMutation.isPending ? 'Preparing...' : 'Download'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const primaryButtonStyle: React.CSSProperties = {
  backgroundColor: '#2563eb',
  color: '#fff',
  border: 'none',
  padding: '10px 16px',
  borderRadius: '8px',
};

const linkButtonStyle: React.CSSProperties = {
  backgroundColor: 'transparent',
  border: 'none',
  color: '#2563eb',
  cursor: 'pointer',
  textDecoration: 'underline',
  padding: 0,
};
