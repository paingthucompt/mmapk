import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

interface AuditLog {
  id: number;
  action: string;
  entityType: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
  user: { name: string };
}

export function AuditLogsPage() {
  const { data } = useQuery({
    queryKey: ['auditLogs'],
    queryFn: async () => {
      const response = await api.get<{ logs: AuditLog[] }>('/audit-logs');
      return response.data.logs;
    },
  });

  if (!data) return <p>Loading audit logs...</p>;

  return (
    <section style={{ background: '#fff', padding: '24px', borderRadius: '12px' }}>
      <h3 style={{ marginTop: 0 }}>Recent activity</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '1px solid #e2e8f0' }}>
            <th>When</th>
            <th>User</th>
            <th>Action</th>
            <th>Entity</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          {data.map((log) => (
            <tr key={log.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td>{new Date(log.createdAt).toLocaleString()}</td>
              <td>{log.user.name}</td>
              <td>{log.action}</td>
              <td>{log.entityType}</td>
              <td>
                <pre style={{ margin: 0, fontSize: '12px' }}>{JSON.stringify(log.metadata, null, 2)}</pre>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
