import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { AxiosError } from 'axios';
import { api } from '../api/client';

interface ForgotPasswordResponse {
  message: string;
  resetToken?: string;
  resetTokenExpiresAt?: string;
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<ForgotPasswordResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await api.post<ForgotPasswordResponse>('/auth/forgot-password', { email });
      setStatus(response.data);
    } catch (err) {
      const axiosError = err as AxiosError<{ message?: string }>;
      setError(axiosError.response?.data?.message ?? 'Unable to process request');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2 style={{ marginTop: 0, marginBottom: '16px', color: '#0f172a' }}>Forgot password</h2>
        <p style={{ marginTop: 0, color: '#475569' }}>Enter your email to receive a reset link.</p>
        <label style={labelStyle}>
          Email
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <button type="submit" style={buttonStyle} disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send reset link'}
        </button>
        <Link to="/login" style={{ textAlign: 'center', color: '#2563eb', textDecoration: 'none' }}>
          Back to login
        </Link>
        {status && (
          <div style={{ marginTop: '16px', color: '#15803d' }}>
            <p style={{ margin: 0 }}>{status.message}</p>
            {status.resetToken && (
              <p style={{ margin: 0 }}>Dev token: {status.resetToken}</p>
            )}
            {status.resetTokenExpiresAt && (
              <p style={{ margin: 0 }}>Expires: {new Date(status.resetTokenExpiresAt).toLocaleString()}</p>
            )}
          </div>
        )}
        {error && <p style={{ color: '#b91c1c' }}>{error}</p>}
      </form>
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#0f172a',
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

