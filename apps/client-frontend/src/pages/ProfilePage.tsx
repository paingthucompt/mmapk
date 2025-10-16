import { useAuth } from '../hooks/useAuth';

export function ProfilePage() {
  const { user } = useAuth();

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
    </section>
  );
}
