import { Router } from 'express';
import { authRouter } from '../modules/auth/auth.router.js';
import { clientRouter } from '../modules/clients/client.router.js';
import { exchangeRateRouter } from '../modules/exchangeRates/exchangeRate.router.js';
import { invoiceRouter } from '../modules/invoices/invoice.router.js';
import { payoutRouter } from '../modules/payouts/payout.router.js';
import { dashboardRouter } from '../modules/dashboard/dashboard.router.js';
import { auditLogRouter } from '../modules/auditLogs/auditLog.router.js';
import { userRouter } from '../modules/users/user.router.js';

const router = Router();

router.use('/auth', authRouter);
router.use('/clients', clientRouter);
router.use('/exchange-rates', exchangeRateRouter);
router.use('/payouts', payoutRouter);
router.use('/invoices', invoiceRouter);
router.use('/dashboard', dashboardRouter);
router.use('/audit-logs', auditLogRouter);
router.use('/users', userRouter);

export { router };
