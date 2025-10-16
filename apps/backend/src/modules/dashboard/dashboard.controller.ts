import type { Request, Response } from 'express';
import { getAdminDashboard, getClientDashboard } from './dashboard.service.js';

export async function adminDashboardController(req: Request, res: Response) {
  const month = (req.query.month as string) ?? new Date().toISOString().slice(0, 7);
  const dashboard = await getAdminDashboard(month);
  res.json({ dashboard });
}

export async function clientDashboardController(req: Request, res: Response) {
  const month = (req.query.month as string) ?? new Date().toISOString().slice(0, 7);
  if (!req.user?.clientId) {
    res.status(400).json({ message: 'Client context missing' });
    return;
  }
  const dashboard = await getClientDashboard(req.user.clientId, month);
  res.json({ dashboard });
}
