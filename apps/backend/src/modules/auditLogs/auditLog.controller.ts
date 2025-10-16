import type { Request, Response } from 'express';
import { listAuditLogs } from './auditLog.service.js';

export async function listAuditLogsController(_req: Request, res: Response) {
  const logs = await listAuditLogs();
  res.json({ logs });
}
