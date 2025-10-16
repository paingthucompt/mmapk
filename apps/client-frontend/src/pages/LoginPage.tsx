import { FormEvent, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState<string | null>(null);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      await login(form.email, form.password);
    } catch (err) {
      console.error(err);
      setError('Login failed');
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #2563eb, #1e40af)',
      }}
    >
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={{ margin: 0, marginBottom: '24px', color: '#0f172a' }}>Client Login</h2>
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
          Password
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            required
          />
        </label>
        {error && <p style={{ color: '#ef4444', margin: 0 }}>{error}</p>}
        <button style={buttonStyle} type="submit">
          Sign in
        </button>
      </form>
    </div>
  );
}

const formStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  width: '320px',
  backgroundColor: '#fff',
  padding: '32px',
  borderRadius: '16px',
};

const labelStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
};

const buttonStyle: React.CSSProperties = {
  backgroundColor: '#2563eb',
  border: 'none',
  padding: '12px 16px',
  color: 'white',
  borderRadius: '8px',
  fontWeight: 600,
};
