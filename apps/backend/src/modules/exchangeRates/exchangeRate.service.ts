import { prisma } from '../../config/prisma.js';
import { HttpError } from '../../utils/httpError.js';

export async function listExchangeRates(params: { from?: string; to?: string } = {}) {
  const { from, to } = params;
  return prisma.exchangeRate.findMany({
    where: {
      rateDate: {
        gte: from ? new Date(from) : undefined,
        lte: to ? new Date(to) : undefined,
      },
    },
    orderBy: { rateDate: 'desc' },
  });
}

export async function createExchangeRate(payload: { rateDate: string; usdToThb: number; thbToMmk: number; notes?: string }) {
  return prisma.exchangeRate.create({
    data: {
      rateDate: new Date(payload.rateDate),
      usdToThb: payload.usdToThb,
      thbToMmk: payload.thbToMmk,
      notes: payload.notes,
    },
  });
}

export async function updateExchangeRate(id: number, payload: Partial<{ rateDate: string; usdToThb: number; thbToMmk: number; notes?: string }>) {
  const exists = await prisma.exchangeRate.findUnique({ where: { id } });
  if (!exists) {
    throw new HttpError(404, 'Rate not found');
  }

  return prisma.exchangeRate.update({
    where: { id },
    data: {
      rateDate: payload.rateDate ? new Date(payload.rateDate) : undefined,
      usdToThb: payload.usdToThb,
      thbToMmk: payload.thbToMmk,
      notes: payload.notes,
    },
  });
}
