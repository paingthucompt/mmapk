import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { api } from '../api/client';

interface Client {
  id: number;
  name: string;
  contactEmail: string;
  contactPhone?: string;
  preferredCurrency: 'THB' | 'MMK';
  deductionPercent: number;
}

export function ClientsPage() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['clients'],
    queryFn: async () => {
      const response = await api.get<{ clients: Client[] }>('/clients');
      return response.data.clients;
    },
  });

  const [form, setForm] = useState({
    name: '',
    contactEmail: '',
    contactPhone: '',
    preferredCurrency: 'THB' as 'THB' | 'MMK',
    deductionPercent: 5,
  });

  const createClientMutation = useMutation({
    mutationFn: async () => {
      await api.post('/clients', form);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      setForm({ name: '', contactEmail: '', contactPhone: '', preferredCurrency: 'THB', deductionPercent: 5 });
    },
  });

  if (isLoading) return <p>Loading clients...</p>;

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>Add new client</h3>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            createClientMutation.mutate();
          }}
          style={{ display: 'grid', gap: '12px', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}
        >
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            Name
            <input
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              required
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            Email
            <input
              type="email"
              value={form.contactEmail}
              onChange={(event) => setForm((prev) => ({ ...prev, contactEmail: event.target.value }))}
              required
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            Phone
            <input
              value={form.contactPhone}
              onChange={(event) => setForm((prev) => ({ ...prev, contactPhone: event.target.value }))}
            />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            Preferred currency
            <select
              value={form.preferredCurrency}
              onChange={(event) => setForm((prev) => ({ ...prev, preferredCurrency: event.target.value as 'THB' | 'MMK' }))}
            >
              <option value="THB">Thai Baht</option>
              <option value="MMK">Myanmar Kyat</option>
            </select>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            Deduction %
            <input
              type="number"
              step="0.1"
              value={form.deductionPercent}
              onChange={(event) => setForm((prev) => ({ ...prev, deductionPercent: Number(event.target.value) }))}
            />
          </label>
          <div style={{ alignSelf: 'end' }}>
            <button type="submit" style={buttonStyle} disabled={createClientMutation.isPending}>
              {createClientMutation.isPending ? 'Saving...' : 'Create client'}
            </button>
          </div>
        </form>
      </section>
      <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>Clients</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #e2e8f0' }}>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Currency</th>
              <th>Deduction %</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((client) => (
              <tr key={client.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                <td>{client.name}</td>
                <td>{client.contactEmail}</td>
                <td>{client.contactPhone ?? '-'}</td>
                <td>{client.preferredCurrency}</td>
                <td>{client.deductionPercent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const buttonStyle: React.CSSProperties = {
  backgroundColor: '#2563eb',
  border: 'none',
  color: 'white',
  padding: '10px 16px',
  borderRadius: '8px',
};
