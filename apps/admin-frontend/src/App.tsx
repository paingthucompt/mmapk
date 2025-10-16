import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { AdminLayout } from './layouts/AdminLayout';
import { DashboardPage } from './pages/DashboardPage';
import { ClientsPage } from './pages/ClientsPage';
import { ExchangeRatesPage } from './pages/ExchangeRatesPage';
import { InvoiceCenterPage } from './pages/InvoiceCenterPage';
import { LoginPage } from './pages/LoginPage';
import { PayoutUploadPage } from './pages/PayoutUploadPage';
import { AuditLogsPage } from './pages/AuditLogsPage';

function PrivateRoute({ children }: { children: JSX.Element }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <AdminLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="clients" element={<ClientsPage />} />
        <Route path="payouts" element={<PayoutUploadPage />} />
        <Route path="exchange-rates" element={<ExchangeRatesPage />} />
        <Route path="invoices" element={<InvoiceCenterPage />} />
        <Route path="audit-logs" element={<AuditLogsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
