import { Router } from 'express';
import { authGuard } from '../../middleware/authGuard.js';
import { listAuditLogsController } from './auditLog.controller.js';

const auditLogRouter = Router();

auditLogRouter.get('/', authGuard(['admin']), listAuditLogsController);

export { auditLogRouter };
