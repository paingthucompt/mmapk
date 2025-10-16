import type { Request, Response } from 'express';
import { createExchangeRate, listExchangeRates, updateExchangeRate } from './exchangeRate.service.js';

export async function listExchangeRatesController(req: Request, res: Response) {
  const exchangeRates = await listExchangeRates({ from: req.query.from as string, to: req.query.to as string });
  res.json({ exchangeRates });
}

export async function createExchangeRateController(req: Request, res: Response) {
  const rate = await createExchangeRate(req.body);
  res.status(201).json({ rate });
}

export async function updateExchangeRateController(req: Request, res: Response) {
  const rateId = Number(req.params.id);
  const rate = await updateExchangeRate(rateId, req.body);
  res.json({ rate });
}
