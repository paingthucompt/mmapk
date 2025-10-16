import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

interface Invoice {
  id: number;
  invoiceNumber: string;
  issueDate: string;
  totalAmount: number;
  currency: 'THB' | 'MMK';
  status: string;
}

export function InvoiceListPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['clientInvoices'],
    queryFn: async () => {
      const response = await api.get<{ invoices: Invoice[] }>('/invoices');
      return response.data.invoices;
    },
  });

  if (isLoading) return <p>Loading invoices...</p>;

  return (
    <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
      <h3 style={{ marginTop: 0 }}>Your invoices</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
            <th>Invoice #</th>
            <th>Date</th>
            <th>Total</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data?.map((invoice) => (
            <tr key={invoice.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td>{invoice.invoiceNumber}</td>
              <td>{invoice.issueDate.slice(0, 10)}</td>
              <td>
                {invoice.totalAmount.toLocaleString()} {invoice.currency}
              </td>
              <td>{invoice.status}</td>
              <td>
                <Link to={`/invoices/${invoice.id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
