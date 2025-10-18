import { FormEvent, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState<string | null>(null);

  if (user) return <Navigate to="/" replace />;

  const appleIcon = useMemo(
    () => (
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden focusable="false" fill="currentColor">
        <path d="M18.71 13.22c-.01-2.09 1.71-3.09 1.79-3.14-0.97-1.42-2.49-1.62-3.03-1.64-1.29-.13-2.51.75-3.16.75-.65 0-1.66-.73-2.72-.71-1.4.02-2.7.82-3.43 2.09-1.49 2.59-.38 6.41 1.07 8.51.71 1.03 1.57 2.18 2.69 2.14 1.07-.04 1.47-.69 2.76-.69 1.29 0 1.64.69 2.76.67 1.14-.02 1.86-1.05 2.57-2.08.81-1.18 1.14-2.33 1.16-2.39-.03-.01-2.22-.85-2.21-3.51zM16.36 6.45c.6-.73 1.01-1.75.9-2.77-.87.03-1.92.58-2.55 1.31-.56.65-1.05 1.69-.93 2.69.98.08 1.98-.5 2.58-1.23z" />
      </svg>
    ),
    []
  );

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      await login(form.email, form.password);
    } catch (err) {
      console.error(err);
      setError('Invalid credentials');
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, rgba(15,23,42,1) 0%, rgba(30,64,175,0.95) 45%, rgba(14,165,233,0.9) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.12) 0, rgba(255,255,255,0) 45%), radial-gradient(circle at 80% 10%, rgba(14,165,233,0.18) 0, rgba(14,165,233,0) 55%)',
          pointerEvents: 'none',
        }}
      />
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={{ marginTop: 0, marginBottom: '8px', color: '#0f172a', fontSize: '28px', fontWeight: 700 }}>
          Admin Login
        </h2>
        <p style={{ marginTop: 0, marginBottom: '24px', color: 'rgba(15,23,42,0.7)', fontSize: '14px' }}>
          Welcome back! Sign in to manage payouts and clients.
        </p>
        <label style={labelStyle}>
          Email
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
            required
            style={inputStyle}
          />
        </label>
        <label style={labelStyle}>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
            required
            style={inputStyle}
          />
        </label>
        <Link
          to="/forgot-password"
          style={{ color: '#2563eb', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}
        >
          Forgot password?
        </Link>
        {error && <p style={{ color: '#ef4444', margin: 0 }}>{error}</p>}
        <button style={buttonStyle} type="submit">
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.15)',
                boxShadow: '0 4px 10px rgba(0,0,0,0.15)',
              }}
            >
              {appleIcon}
            </span>
            <span>Sign in</span>
          </span>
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
  backgroundColor: 'rgba(255,255,255,0.15)',
  padding: '36px',
  borderRadius: '20px',
  backdropFilter: 'blur(14px)',
  boxShadow: '0 18px 45px rgba(15,23,42,0.25)',
  border: '1px solid rgba(255,255,255,0.2)',
};

const labelStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  color: '#0f172a',
  fontWeight: 500,
  fontSize: '14px',
};

const buttonStyle: React.CSSProperties = {
  background: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 50%, #8b5cf6 100%)',
  border: 'none',
  padding: '14px 20px',
  color: 'white',
  borderRadius: '999px',
  fontWeight: 600,
  fontSize: '16px',
  cursor: 'pointer',
  boxShadow: '0 12px 25px rgba(99,102,241,0.35)',
  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
};

const inputStyle: React.CSSProperties = {
  border: '1px solid rgba(15,23,42,0.1)',
  borderRadius: '10px',
  padding: '12px 14px',
  fontSize: '14px',
  backgroundColor: 'rgba(255,255,255,0.85)',
  color: '#0f172a',
  outline: 'none',
  boxShadow: '0 0 0 rgba(99,102,241,0)',
};
