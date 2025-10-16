import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '../api/client';

interface PayoutFormRow {
  platformAccountId: number;
  payoutMonth: string;
  sourceAmount: number;
  convertedThbAmount: number;
  exchangeRateUsedThb: number;
  rawReferenceId?: string;
}

export function PayoutUploadPage() {
  const [rows, setRows] = useState<PayoutFormRow[]>([
    {
      platformAccountId: 1,
      payoutMonth: new Date().toISOString().slice(0, 10),
      sourceAmount: 0,
      convertedThbAmount: 0,
      exchangeRateUsedThb: 0,
    },
  ]);

  const importMutation = useMutation({
    mutationFn: async () => {
      await api.post('/payouts/import', rows);
    },
  });

  return (
    <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', display: 'grid', gap: '16px' }}>
      <h3 style={{ marginTop: 0 }}>Manual payout entry</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
            <th>Platform Account ID</th>
            <th>Payout Month</th>
            <th>USD Amount</th>
            <th>THB Amount</th>
            <th>USD→THB Rate</th>
            <th>Reference</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td>
                <input
                  type="number"
                  value={row.platformAccountId}
                  onChange={(event) => updateRow(index, { platformAccountId: Number(event.target.value) })}
                />
              </td>
              <td>
                <input
                  type="date"
                  value={row.payoutMonth}
                  onChange={(event) => updateRow(index, { payoutMonth: event.target.value })}
                />
              </td>
              <td>
                <input
                  type="number"
                  value={row.sourceAmount}
                  onChange={(event) => updateRow(index, { sourceAmount: Number(event.target.value) })}
                />
              </td>
              <td>
                <input
                  type="number"
                  value={row.convertedThbAmount}
                  onChange={(event) => updateRow(index, { convertedThbAmount: Number(event.target.value) })}
                />
              </td>
              <td>
                <input
                  type="number"
                  step="0.0001"
                  value={row.exchangeRateUsedThb}
                  onChange={(event) => updateRow(index, { exchangeRateUsedThb: Number(event.target.value) })}
                />
              </td>
              <td>
                <input
                  value={row.rawReferenceId ?? ''}
                  onChange={(event) => updateRow(index, { rawReferenceId: event.target.value })}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button
          type="button"
          style={secondaryButtonStyle}
          onClick={() =>
            setRows((prev) => [
              ...prev,
              {
                platformAccountId: 1,
                payoutMonth: new Date().toISOString().slice(0, 10),
                sourceAmount: 0,
                convertedThbAmount: 0,
                exchangeRateUsedThb: 0,
              },
            ])
          }
        >
          Add row
        </button>
        <button type="button" style={primaryButtonStyle} onClick={() => importMutation.mutate()}>
          {importMutation.isPending ? 'Uploading...' : 'Upload payouts'}
        </button>
      </div>
    </div>
  );

  function updateRow(index: number, input: Partial<PayoutFormRow>) {
    setRows((prev) => prev.map((row, rowIndex) => (rowIndex === index ? { ...row, ...input } : row)));
  }
}

const primaryButtonStyle: React.CSSProperties = {
  backgroundColor: '#2563eb',
  border: 'none',
  color: 'white',
  padding: '10px 16px',
  borderRadius: '8px',
};

const secondaryButtonStyle: React.CSSProperties = {
  backgroundColor: '#e2e8f0',
  border: 'none',
  color: '#0f172a',
  padding: '10px 16px',
  borderRadius: '8px',
};
