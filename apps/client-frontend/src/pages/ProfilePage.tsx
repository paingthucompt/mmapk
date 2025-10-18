import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../hooks/useAuth';

interface ClientProfile {
  id: number;
  name: string;
  contactEmail: string;
  autoApproveInvites: boolean;
}

export function ProfilePage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const clientQuery = useQuery({
    queryKey: ['client-profile'],
    queryFn: async () => {
      const response = await api.get<{ client: ClientProfile }>('/clients/self');
      return response.data.client;
    },
    enabled: !!user,
  });

  const toggleMutation = useMutation({
    mutationFn: async (autoApproveInvites: boolean) => {
      await api.patch('/clients/self/settings', { autoApproveInvites });
    },
    onSuccess: (_data, autoApproveInvites) => {
      queryClient.invalidateQueries({ queryKey: ['client-profile'] });
      setFeedback(`Self-approve invites ${autoApproveInvites ? 'enabled' : 'disabled'}.`);
      setError(null);
    },
    onError: (err: AxiosError<{ message?: string }>) => {
      setError(err.response?.data?.message ?? 'Unable to update setting');
      setFeedback(null);
    },
  });

  if (!user) return null;

  return (
    <section style={{ background: '#fff', padding: '24px', borderRadius: '12px', display: 'grid', gap: '12px' }}>
      <h3 style={{ marginTop: 0 }}>Profile</h3>
      <div>
        <strong>Name:</strong> {user.name}
      </div>
      <div>
        <strong>Email:</strong> {user.email}
      </div>
      <div>
        <strong>Client ID:</strong> {user.clientId}
      </div>
      {clientQuery.data && (
        <>
          <div>
            <strong>Client name:</strong> {clientQuery.data.name}
          </div>
          <div>
            <strong>Contact email:</strong> {clientQuery.data.contactEmail}
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px' }}>
            <input
              type="checkbox"
              checked={clientQuery.data.autoApproveInvites}
              onChange={(event) => toggleMutation.mutate(event.target.checked)}
              disabled={toggleMutation.isPending}
            />
            Allow new portal users without admin approval
          </label>
          <p style={{ margin: 0, color: '#475569', fontSize: '14px' }}>
            Disable this to require an admin to approve invites created for this client.
          </p>
        </>
      )}
      {clientQuery.isLoading && <p>Loading client settings...</p>}
      {feedback && <p style={{ color: '#15803d' }}>{feedback}</p>}
      {error && <p style={{ color: '#b91c1c' }}>{error}</p>}
    </section>
  );
}
