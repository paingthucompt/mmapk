import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import { useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../hooks/useAuth';

type UserStatus = 'ACTIVE' | 'INVITED' | 'INACTIVE';

interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'client';
  status: UserStatus;
  lastLogin?: string | null;
  createdAt: string;
  client?: { id: number; name: string } | null;
}

interface ClientOption {
  id: number;
  name: string;
}

interface CreateUserResponse {
  user: User;
  resetToken?: string;
  resetTokenExpiresAt?: string;
  temporaryPassword?: string;
  requiresApproval?: boolean;
}

interface ResetResponse {
  resetToken?: string;
  resetTokenExpiresAt?: string;
  email: string;
}

type FormState = {
  name: string;
  email: string;
  role: 'admin' | 'client';
  clientId: string;
  invite: boolean;
  temporaryPassword: string;
};

const initialForm: FormState = {
  name: '',
  email: '',
  role: 'admin',
  clientId: '',
  invite: true,
  temporaryPassword: '',
};

export function UsersPage() {
  const { user: currentUser } = useAuth();
  const queryClient = useQueryClient();
  const [form, setForm] = useState<FormState>(initialForm);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const usersQuery = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await api.get<{ users: User[] }>('/users');
      return response.data.users;
    },
  });

  const clientsQuery = useQuery({
    queryKey: ['clients'],
    queryFn: async () => {
      const response = await api.get<{ clients: ClientOption[] }>('/clients');
      return response.data.clients;
    },
  });

  const createUserMutation = useMutation({
    mutationFn: async (values: FormState) => {
      const payload: Record<string, unknown> = {
        name: values.name,
        email: values.email,
        role: values.role,
        invite: values.invite,
      };

      if (values.role === 'client') {
        payload.clientId = Number(values.clientId);
      }

      if (!values.invite) {
        payload.temporaryPassword = values.temporaryPassword;
      }

      const response = await api.post<CreateUserResponse>('/users', payload);
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setForm((prev) => ({ ...initialForm, role: prev.role }));
      const messageSegments: string[] = [`Created user for ${data.user.email}`];
      if (data.resetToken) {
        messageSegments.push(`Invite token: ${data.resetToken}`);
      }
      if (data.resetTokenExpiresAt) {
        messageSegments.push(`Token expires: ${new Date(data.resetTokenExpiresAt).toLocaleString()}`);
      }
      if (data.temporaryPassword) {
        messageSegments.push(`Temporary password: ${data.temporaryPassword}`);
      }
      if (data.requiresApproval) {
        messageSegments.push('Pending manual approval – issue reset link once ready.');
      }
      setSuccessMessage(messageSegments.join(' • '));
      setErrorMessage(null);
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      setErrorMessage(error.response?.data?.message ?? 'Failed to create user');
      setSuccessMessage(null);
    },
  });

  const statusMutation = useMutation({
    mutationFn: async ({ userId, status }: { userId: number; status: UserStatus }) => {
      await api.patch(`/users/${userId}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      setErrorMessage(error.response?.data?.message ?? 'Unable to update status');
      setSuccessMessage(null);
    },
  });

  const resetPasswordMutation = useMutation({
    mutationFn: async (userId: number) => {
      const response = await api.post<ResetResponse>(`/users/${userId}/reset-password`);
      return response.data;
    },
    onSuccess: (data) => {
      const segments = [`Password reset initiated for ${data.email}`];
      if (data.resetToken) {
        segments.push(`Reset token: ${data.resetToken}`);
      }
      if (data.resetTokenExpiresAt) {
        segments.push(`Token expires: ${new Date(data.resetTokenExpiresAt).toLocaleString()}`);
      }
      setSuccessMessage(segments.join(' • '));
      setErrorMessage(null);
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      setErrorMessage(error.response?.data?.message ?? 'Unable to trigger password reset');
      setSuccessMessage(null);
    },
  });

  if (usersQuery.isLoading || clientsQuery.isLoading) {
    return <p>Loading user management...</p>;
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (form.role === 'client' && !form.clientId) {
      setErrorMessage('Client selection is required for client users');
      setSuccessMessage(null);
      return;
    }
    createUserMutation.mutate(form);
  }

  function toggleStatus(user: User) {
    const nextStatus: UserStatus = user.status === 'INACTIVE' ? 'ACTIVE' : 'INACTIVE';
    statusMutation.mutate({ userId: user.id, status: nextStatus });
  }

  return (
    <div style={{ display: 'grid', gap: '24px' }}>
      <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>Invite or create user</h3>
        <p style={{ marginTop: 0, color: '#64748b' }}>
          Invite sends a reset token (for sharing out of band). Uncheck to set a temporary password immediately.
        </p>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          <label style={labelStyle}>
            Name
            <input value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} required />
          </label>
          <label style={labelStyle}>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              required
            />
          </label>
          <label style={labelStyle}>
            Role
            <select
              value={form.role}
              onChange={(event) => {
                const role = event.target.value as 'admin' | 'client';
                setForm((prev) => ({ ...prev, role, clientId: role === 'client' ? prev.clientId : '' }));
              }}
            >
              <option value="admin">Admin</option>
              <option value="client">Client</option>
            </select>
          </label>
          {form.role === 'client' && (
            <label style={labelStyle}>
              Client
              <select
                value={form.clientId}
                onChange={(event) => setForm((prev) => ({ ...prev, clientId: event.target.value }))}
                required
              >
                <option value="">Select client</option>
                {clientsQuery.data?.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label style={{ ...labelStyle, gridColumn: '1 / span 2', flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
            <input
              type="checkbox"
              checked={form.invite}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, invite: event.target.checked, temporaryPassword: event.target.checked ? '' : prev.temporaryPassword }))
              }
            />
            Send invite with reset link
          </label>
          {!form.invite && (
            <label style={labelStyle}>
              Temporary password
              <input
                value={form.temporaryPassword}
                onChange={(event) => setForm((prev) => ({ ...prev, temporaryPassword: event.target.value }))}
                minLength={8}
                required
              />
            </label>
          )}
          <div style={{ gridColumn: '1 / span 2' }}>
            <button type="submit" style={buttonStyle} disabled={createUserMutation.isPending}>
              {createUserMutation.isPending ? 'Saving...' : 'Create user'}
            </button>
          </div>
        </form>
        {successMessage && <p style={{ color: '#15803d', marginTop: '16px' }}>{successMessage}</p>}
        {errorMessage && <p style={{ color: '#b91c1c', marginTop: '16px' }}>{errorMessage}</p>}
      </section>

      <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
        <h3 style={{ marginTop: 0 }}>Users</h3>
        {usersQuery.data?.length === 0 ? (
          <p>No users yet.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #e2e8f0' }}>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Client</th>
                <th>Last login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersQuery.data?.map((user) => {
                const isSelf = currentUser?.id === user.id;
                return (
                  <tr key={user.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td style={{ textTransform: 'capitalize' }}>{user.role}</td>
                    <td>
                      <span style={{ ...statusPillStyle, backgroundColor: statusColor(user.status) }}>{user.status}</span>
                    </td>
                    <td>{user.client ? user.client.name : '-'}</td>
                    <td>{user.lastLogin ? new Date(user.lastLogin).toLocaleString() : 'Never'}</td>
                    <td style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        style={secondaryButtonStyle}
                        onClick={() => resetPasswordMutation.mutate(user.id)}
                        disabled={resetPasswordMutation.isPending}
                      >
                        {user.status === 'INVITED' ? 'Resend invite' : 'Reset password'}
                      </button>
                      <button
                        type="button"
                        style={dangerButtonStyle}
                        onClick={() => toggleStatus(user)}
                        disabled={statusMutation.isPending || isSelf}
                        title={isSelf ? 'You cannot change your own status' : undefined}
                      >
                        {user.status === 'INACTIVE' ? 'Reactivate' : 'Deactivate'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

function statusColor(status: UserStatus) {
  switch (status) {
    case 'ACTIVE':
      return '#bbf7d0';
    case 'INVITED':
      return '#fde68a';
    case 'INACTIVE':
    default:
      return '#fecaca';
  }
}

const labelStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const buttonStyle: React.CSSProperties = {
  backgroundColor: '#2563eb',
  border: 'none',
  padding: '10px 16px',
  color: 'white',
  borderRadius: '8px',
  fontWeight: 600,
};

const secondaryButtonStyle: React.CSSProperties = {
  backgroundColor: '#1e293b',
  border: 'none',
  color: 'white',
  padding: '8px 12px',
  borderRadius: '6px',
  fontSize: '14px',
};

const dangerButtonStyle: React.CSSProperties = {
  backgroundColor: '#ef4444',
  border: 'none',
  color: 'white',
  padding: '8px 12px',
  borderRadius: '6px',
  fontSize: '14px',
};

const statusPillStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  textTransform: 'uppercase',
  color: '#0f172a',
};
