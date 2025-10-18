import { useMutation } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { api } from '../api/client';

interface PayoutFormRow {
  platformAccountId: number;
  payoutMonth: string;
  sourceAmount: number;
  convertedThbAmount: number;
  exchangeRateUsedThb: number;
  rawReferenceId?: string;
}

const newRow = (): PayoutFormRow => ({
  platformAccountId: 1,
  payoutMonth: new Date().toISOString().slice(0, 10),
  sourceAmount: 0,
  convertedThbAmount: 0,
  exchangeRateUsedThb: 0,
  rawReferenceId: '',
});

export function PayoutUploadPage() {
  const [rows, setRows] = useState<PayoutFormRow[]>([newRow()]);

  const totals = useMemo(() => {
    const totalUsd = rows.reduce((sum, row) => sum + (Number(row.sourceAmount) || 0), 0);
    const totalThb = rows.reduce((sum, row) => sum + (Number(row.convertedThbAmount) || 0), 0);
    return {
      usd: totalUsd,
      thb: totalThb,
    };
  }, [rows]);

  const uploadMutation = useMutation({
    mutationFn: async (payload: PayoutFormRow[]) => {
      await api.post('/payouts/import', payload);
    },
    onSuccess: () => {
      setRows([newRow()]);
      window.alert('Payouts uploaded successfully.');
    },
    onError: (error) => {
      console.error(error);
      window.alert('Upload failed. Kindly review your inputs and try again.');
    },
  });

  const isInvalid =
    rows.length === 0 ||
    rows.some(
      (row) =>
        !row.platformAccountId ||
        !row.payoutMonth ||
        row.sourceAmount <= 0 ||
        row.convertedThbAmount <= 0 ||
        row.exchangeRateUsedThb <= 0
    );

  const headerInfoStyle: React.CSSProperties = { fontSize: '14px', color: '#64748b', margin: '4px 0 0' };

  return (
    <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', display: 'grid', gap: '16px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px' }}>
        <div>
          <h3 style={{ margin: 0 }}>Manual payout entry</h3>
          <p style={headerInfoStyle}>
            USD ပမာဏကို ထည့်ပြီး Rate (1 USD = X THB) နဲ့အတူ ဖြည့်ပါ။ Rate/THB ထည့်လိုက်ရင် သဘောတူအောင် auto တွက်ပေးပါမယ်။
          </p>
        </div>
        <div style={{ textAlign: 'right', fontSize: '14px', color: '#334155' }}>
          <div>
            USD Gross:{' '}
            <strong>
              {totals.usd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </strong>
          </div>
          <div>
            THB Gross:{' '}
            <strong>
              {totals.thb.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </strong>
          </div>
        </div>
      </header>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
            <th>Platform Account ID</th>
            <th>Payout Date</th>
            <th>USD Amount</th>
            <th>THB Amount</th>
            <th>USD→THB Rate</th>
            <th>Reference</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td>
                <input
                  type="number"
                  min={1}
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
                  min={0}
                  value={row.sourceAmount}
                  onChange={(event) => handleUsdChange(index, Number(event.target.value))}
                />
              </td>
              <td>
                <input
                  type="number"
                  min={0}
                  value={row.convertedThbAmount}
                  onChange={(event) => handleThbChange(index, Number(event.target.value))}
                />
              </td>
              <td>
                <input
                  type="number"
                  min={0}
                  step="0.0001"
                  value={row.exchangeRateUsedThb}
                  onChange={(event) => handleRateChange(index, Number(event.target.value))}
                />
              </td>
              <td>
                <input
                  value={row.rawReferenceId ?? ''}
                  onChange={(event) => updateRow(index, { rawReferenceId: event.target.value })}
                />
              </td>
              <td style={{ textAlign: 'right' }}>
                <button
                  type="button"
                  style={dangerButtonStyle}
                  onClick={() => removeRow(index)}
                  disabled={rows.length === 1}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', gap: '12px' }}>
        <button type="button" style={secondaryButtonStyle} onClick={() => setRows((prev) => [...prev, newRow()])}>
          Add row
        </button>
        <button
          type="button"
          style={{
            ...primaryButtonStyle,
            cursor: isInvalid || uploadMutation.isPending ? 'not-allowed' : 'pointer',
            opacity: isInvalid || uploadMutation.isPending ? 0.6 : 1,
          }}
          disabled={isInvalid || uploadMutation.isPending}
          onClick={() => uploadMutation.mutate(rows)}
        >
          {uploadMutation.isPending ? 'Uploading...' : 'Upload payouts'}
        </button>
      </div>
    </div>
  );

  function updateRow(index: number, input: Partial<PayoutFormRow>) {
    setRows((prev) => prev.map((row, rowIndex) => (rowIndex === index ? { ...row, ...input } : row)));
  }

  function handleUsdChange(index: number, usd: number) {
    setRows((prev) =>
      prev.map((row, rowIndex) =>
        rowIndex === index
          ? {
              ...row,
              sourceAmount: usd,
              convertedThbAmount:
                usd > 0 && row.exchangeRateUsedThb > 0
                  ? Number((usd * row.exchangeRateUsedThb).toFixed(2))
                  : row.convertedThbAmount,
            }
          : row
      )
    );
  }

  function handleRateChange(index: number, rate: number) {
    setRows((prev) =>
      prev.map((row, rowIndex) =>
        rowIndex === index
          ? {
              ...row,
              exchangeRateUsedThb: rate,
              convertedThbAmount:
                rate > 0 ? Number((row.sourceAmount * rate).toFixed(2)) : row.convertedThbAmount,
            }
          : row
      )
    );
  }

  function handleThbChange(index: number, thb: number) {
    setRows((prev) =>
      prev.map((row, rowIndex) =>
        rowIndex === index
          ? {
              ...row,
              convertedThbAmount: thb,
              exchangeRateUsedThb:
                row.sourceAmount > 0 ? Number((thb / row.sourceAmount).toFixed(4)) : row.exchangeRateUsedThb,
            }
          : row
      )
    );
  }

  function removeRow(index: number) {
    setRows((prev) => prev.filter((_, rowIndex) => rowIndex !== index));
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
  cursor: 'pointer',
};

const dangerButtonStyle: React.CSSProperties = {
  backgroundColor: 'transparent',
  border: 'none',
  color: '#dc2626',
  cursor: 'pointer',
  textDecoration: 'underline',
  padding: 0,
};
