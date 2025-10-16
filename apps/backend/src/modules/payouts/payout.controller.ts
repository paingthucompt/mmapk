import type { Request, Response } from 'express';
import { createPayouts, getPayoutById, listPayouts } from './payout.service.js';

export async function listPayoutsController(req: Request, res: Response) {
  const clientFilter =
    req.user?.role === 'client'
      ? req.user.clientId
      : req.query.clientId
      ? Number(req.query.clientId)
      : undefined;
  const payouts = await listPayouts(clientFilter);
  res.json({ payouts });
}

export async function getPayoutController(req: Request, res: Response) {
  const payoutId = Number(req.params.id);
  const payout = await getPayoutById(payoutId);
  if (req.user?.role === 'client' && payout.platformAccount.clientId !== req.user.clientId) {
    res.status(403).json({ message: 'Insufficient permissions' });
    return;
  }
  res.json({ payout });
}

export async function createPayoutsController(req: Request, res: Response) {
  const payloads = req.body as Array<{
    platformAccountId: number;
    payoutMonth: string;
    sourceAmount: number;
    convertedThbAmount: number;
    exchangeRateUsedThb: number;
    rawReferenceId?: string;
  }>;
  const created = await createPayouts(payloads, req.user?.userId);
  res.status(201).json({ payouts: created });
}
