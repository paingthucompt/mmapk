import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import type { AxiosError } from 'axios';
import { api } from '../api/client';

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const token = params.get('token');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!token) {
    return (
      <div style={containerStyle}>
        <div style={formStyle}>
          <h2 style={{ marginTop: 0, marginBottom: '16px', color: '#0f172a' }}>Reset password</h2>
          <p style={{ margin: 0 }}>The reset link is invalid or has expired.</p>
          <Link to="/forgot-password" style={{ color: '#2563eb', textDecoration: 'none', marginTop: '16px' }}>
            Request new reset link
          </Link>
        </div>
      </div>
    );
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      await api.post('/auth/reset-password', { token, password });
      setSuccess('Password updated. You can now sign in.');
    } catch (err) {
      const axiosError = err as AxiosError<{ message?: string }>;
      setError(axiosError.response?.data?.message ?? 'Failed to reset password');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={{ marginTop: 0, marginBottom: '16px', color: '#0f172a' }}>Set a new password</h2>
        <label style={labelStyle}>
          New password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} />
        </label>
        <label style={labelStyle}>
          Confirm password
          <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={8} />
        </label>
        <button type="submit" style={buttonStyle} disabled={isSubmitting}>
          {isSubmitting ? 'Updating...' : 'Reset password'}
        </button>
        <Link to="/login" style={{ textAlign: 'center', color: '#2563eb', textDecoration: 'underline' }}>
          Back to login
        </Link>
        {success && <p style={{ color: '#bbf7d0' }}>{success}</p>}
        {error && <p style={{ color: '#fecaca' }}>{error}</p>}
      </form>
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: 'linear-gradient(135deg, #2563eb, #1e40af)',
  padding: '16px',
};

const formStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  backgroundColor: '#fff',
  padding: '32px',
  borderRadius: '16px',
  width: '320px',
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
