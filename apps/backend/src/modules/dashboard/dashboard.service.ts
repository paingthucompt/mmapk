import { prisma } from '../../config/prisma.js';

export async function getAdminDashboard(monthIso: string) {
  const monthStart = new Date(`${monthIso}-01T00:00:00.000Z`);
  const monthEnd = new Date(monthStart);
  monthEnd.setMonth(monthEnd.getMonth() + 1);

  const [totalPayouts, totalDeductions, clientSummaries] = await Promise.all([
    prisma.payout.aggregate({
      _sum: { convertedThbAmount: true },
      where: { payoutMonth: { gte: monthStart, lt: monthEnd } },
    }),
    prisma.invoice.aggregate({
      _sum: { deductionAmount: true },
      where: { issueDate: { gte: monthStart, lt: monthEnd } },
    }),
    prisma.client.findMany({
      include: {
        invoices: {
          where: { issueDate: { gte: monthStart, lt: monthEnd } },
          select: {
            totalAmount: true,
            currency: true,
          },
        },
      },
      orderBy: { name: 'asc' },
    }),
  ]);

  return {
    totalPayoutThb: Number(totalPayouts._sum.convertedThbAmount ?? 0),
    totalDeductions: Number(totalDeductions._sum.deductionAmount ?? 0),
    clients: clientSummaries.map((client) => ({
      id: client.id,
      name: client.name,
      preferredCurrency: client.preferredCurrency,
      invoices: client.invoices,
    })),
  };
}

export async function getClientDashboard(clientId: number, monthIso: string) {
  const monthStart = new Date(`${monthIso}-01T00:00:00.000Z`);
  const monthEnd = new Date(monthStart);
  monthEnd.setMonth(monthEnd.getMonth() + 1);

  const [payouts, invoices] = await Promise.all([
    prisma.payout.findMany({
      where: {
        platformAccount: { clientId },
        payoutMonth: { gte: monthStart, lt: monthEnd },
      },
      orderBy: { payoutMonth: 'asc' },
    }),
    prisma.invoice.findMany({
      where: {
        clientId,
        issueDate: { gte: monthStart, lt: monthEnd },
      },
      include: { lineItems: true },
    }),
  ]);

  return {
    payouts,
    invoices,
  };
}
