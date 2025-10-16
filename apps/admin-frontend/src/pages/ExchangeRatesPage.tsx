import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '../api/client';

interface ExchangeRate {
  id: number;
  rateDate: string;
  usdToThb: number;
  thbToMmk: number;
  notes?: string;
}

export function ExchangeRatesPage() {
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: ['exchangeRates'],
    queryFn: async () => {
      const response = await api.get<{ exchangeRates: ExchangeRate[] }>('/exchange-rates');
      return response.data.exchangeRates;
    },
  });

  const [form, setForm] = useState({
    rateDate: new Date().toISOString().slice(0, 10),
    usdToThb: 35,
    thbToMmk: 70,
    notes: '',
  });

  const createRateMutation = useMutation({
    mutationFn: async () => {
      await api.post('/exchange-rates', form);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['exchangeRates'] });
    },
  });

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>Add exchange rate</h3>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            createRateMutation.mutate();
          }}
          style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
        >
          <label style={labelStyle}>
            Date
            <input
              type="date"
              value={form.rateDate}
              onChange={(event) => setForm((prev) => ({ ...prev, rateDate: event.target.value }))}
            />
          </label>
          <label style={labelStyle}>
            USD → THB
            <input
              type="number"
              step="0.0001"
              value={form.usdToThb}
              onChange={(event) => setForm((prev) => ({ ...prev, usdToThb: Number(event.target.value) }))}
            />
          </label>
          <label style={labelStyle}>
            THB → MMK
            <input
              type="number"
              step="0.0001"
              value={form.thbToMmk}
              onChange={(event) => setForm((prev) => ({ ...prev, thbToMmk: Number(event.target.value) }))}
            />
          </label>
          <label style={{ ...labelStyle, flex: '1 1 100%' }}>
            Notes
            <textarea
              value={form.notes}
              onChange={(event) => setForm((prev) => ({ ...prev, notes: event.target.value }))}
              rows={2}
            />
          </label>
          <button style={primaryButtonStyle} type="submit">
            {createRateMutation.isPending ? 'Saving...' : 'Save rate'}
          </button>
        </form>
      </section>
      <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>History</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
              <th>Date</th>
              <th>USD → THB</th>
              <th>THB → MMK</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((rate) => (
              <tr key={rate.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td>{rate.rateDate.slice(0, 10)}</td>
                <td>{rate.usdToThb}</td>
                <td>{rate.thbToMmk}</td>
                <td>{rate.notes ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
};

const primaryButtonStyle: React.CSSProperties = {
  backgroundColor: '#2563eb',
  color: '#fff',
  border: 'none',
  padding: '10px 16px',
  borderRadius: '8px',
};
