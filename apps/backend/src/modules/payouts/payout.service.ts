import { prisma } from '../../config/prisma.js';
import { HttpError } from '../../utils/httpError.js';

interface PayoutInput {
  platformAccountId: number;
  payoutMonth: string;
  sourceAmount: number;
  convertedThbAmount: number;
  exchangeRateUsedThb: number;
  rawReferenceId?: string;
}

export async function listPayouts(clientId?: number) {
  return prisma.payout.findMany({
    where: {
      platformAccount: clientId ? { clientId } : undefined,
    },
    include: {
      platformAccount: {
        select: {
          id: true,
          platform: true,
          accountIdentifier: true,
          clientId: true,
        },
      },
      invoiceLinks: true,
    },
    orderBy: { payoutMonth: 'desc' },
  });
}

export async function getPayoutById(payoutId: number) {
  const payout = await prisma.payout.findUnique({
    where: { id: payoutId },
    include: {
      platformAccount: true,
      invoiceLinks: {
        include: {
          invoice: true,
        },
      },
    },
  });

  if (!payout) {
    throw new HttpError(404, 'Payout not found');
  }

  return payout;
}

export async function createPayouts(payloads: PayoutInput[], userId?: number) {
  const created = await prisma.$transaction(
    payloads.map((payload) =>
      prisma.payout.create({
        data: {
          platformAccountId: payload.platformAccountId,
          payoutMonth: new Date(payload.payoutMonth),
          sourceAmount: payload.sourceAmount,
          convertedThbAmount: payload.convertedThbAmount,
          exchangeRateUsedThb: payload.exchangeRateUsedThb,
          rawReferenceId: payload.rawReferenceId,
          uploadedByUserId: userId,
        },
      })
    )
  );

  return created;
}
