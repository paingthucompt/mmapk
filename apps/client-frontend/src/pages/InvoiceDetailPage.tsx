import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { api } from '../api/client';

interface InvoiceDetail {
  id: number;
  invoiceNumber: string;
  issueDate: string;
  currency: 'THB' | 'MMK';
  subtotalAmount: number;
  deductionAmount: number;
  totalAmount: number;
  lineItems: Array<{
    id: number;
    description: string;
    amountBeforeDeduction: number;
    feePercent: number;
    feeAmount: number;
    finalAmount: number;
  }>;
}

export function InvoiceDetailPage() {
  const params = useParams<{ id: string }>();
  const invoiceId = params.id;
  const { data, isLoading } = useQuery({
    queryKey: ['invoice', invoiceId],
    enabled: Boolean(invoiceId),
    queryFn: async () => {
      const response = await api.get<{ invoice: InvoiceDetail }>(`/invoices/${invoiceId}`);
      return response.data.invoice;
    },
  });

  if (isLoading || !data) return <p>Loading invoice...</p>;

  return (
    <section style={{ background: '#fff', padding: '24px', borderRadius: '12px', display: 'grid', gap: '16px' }}>
      <header>
        <h2 style={{ margin: 0 }}>Invoice {data.invoiceNumber}</h2>
        <p style={{ margin: 0, color: '#64748b' }}>Issued {data.issueDate.slice(0, 10)}</p>
      </header>
      <div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <th>Description</th>
              <th>Amount</th>
              <th>Fee %</th>
              <th>Fee</th>
              <th>Final</th>
            </tr>
          </thead>
          <tbody>
            {data.lineItems.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td>{item.description}</td>
                <td>{item.amountBeforeDeduction.toLocaleString()}</td>
                <td>{item.feePercent}</td>
                <td>{item.feeAmount.toLocaleString()}</td>
                <td>{item.finalAmount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
        <span>Subtotal: {data.subtotalAmount.toLocaleString()} {data.currency}</span>
        <span>Deduction: {data.deductionAmount.toLocaleString()} {data.currency}</span>
        <strong>Total: {data.totalAmount.toLocaleString()} {data.currency}</strong>
        <a href={`/api/invoices/${data.id}/pdf`} target="_blank" rel="noreferrer">
          Download PDF
        </a>
      </footer>
    </section>
  );
}
