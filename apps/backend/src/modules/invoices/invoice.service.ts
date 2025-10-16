import { prisma } from '../../config/prisma.js';
import { HttpError } from '../../utils/httpError.js';
import { generateInvoicePdf } from '../../services/pdf/invoicePdf.service.js';

function buildInvoiceNumber(date: Date, clientId: number) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `INV-${year}${month}-${clientId}`;
}

export async function listInvoices(params: { clientId?: number; status?: string } = {}) {
  return prisma.invoice.findMany({
    where: {
      clientId: params.clientId,
      status: params.status as any,
    },
    include: {
      client: true,
      lineItems: true,
    },
    orderBy: { issueDate: 'desc' },
  });
}

export async function getInvoiceById(id: number) {
  const invoice = await prisma.invoice.findUnique({
    where: { id },
    include: {
      client: true,
      lineItems: true,
      payoutLinks: {
        include: {
          payout: {
            include: {
              platformAccount: true,
            },
          },
        },
      },
    },
  });

  if (!invoice) {
    throw new HttpError(404, 'Invoice not found');
  }

  return invoice;
}

export async function generateMonthlyInvoices(billingMonth: string, createdByUserId: number) {
  const startDate = new Date(`${billingMonth}-01T00:00:00.000Z`);
  const endDate = new Date(startDate);
  endDate.setMonth(endDate.getMonth() + 1);

  const payouts = await prisma.payout.findMany({
    where: {
      payoutMonth: {
        gte: startDate,
        lt: endDate,
      },
    },
    include: {
      platformAccount: {
        include: {
          client: true,
        },
      },
    },
  });

  if (!payouts.length) {
    throw new HttpError(400, 'No payouts available for selected month');
  }

  const latestExchangeRate = await prisma.exchangeRate.findFirst({
    where: { rateDate: { lte: endDate } },
    orderBy: { rateDate: 'desc' },
  });

  if (!latestExchangeRate) {
    throw new HttpError(400, 'No exchange rate found for this period');
  }

  const grouped = new Map<number, typeof payouts>();
  payouts.forEach((payout) => {
    const clientId = payout.platformAccount.clientId;
    const existing = grouped.get(clientId) || [];
    existing.push(payout);
    grouped.set(clientId, existing);
  });

  const results = [];
  for (const [clientId, clientPayouts] of grouped.entries()) {
    const client = clientPayouts[0].platformAccount.client;
    if (!client) continue;

    const subtotalThb = clientPayouts.reduce((sum, payout) => sum + Number(payout.convertedThbAmount), 0);
    const deductionPercent = Number(client.deductionPercent);
    const deductionAmountThb = (subtotalThb * deductionPercent) / 100;
    const netThb = subtotalThb - deductionAmountThb;

    let finalCurrency = client.preferredCurrency;
    let subtotal = subtotalThb;
    let deductionAmount = deductionAmountThb;
    let net = netThb;

    if (client.preferredCurrency === 'MMK') {
      subtotal = subtotalThb * Number(latestExchangeRate.thbToMmk);
      deductionAmount = deductionAmountThb * Number(latestExchangeRate.thbToMmk);
      net = netThb * Number(latestExchangeRate.thbToMmk);
    }

    const invoiceNumber = buildInvoiceNumber(startDate, clientId);
    const invoice = await prisma.invoice.create({
      data: {
        invoiceNumber,
        clientId,
        issueDate: new Date(),
        currency: finalCurrency,
        subtotalAmount: subtotal,
        deductionPercent,
        deductionAmount,
        totalAmount: net,
        createdByUserId,
        lineItems: {
          create: clientPayouts.map((payout) => {
            const amountBefore = Number(payout.convertedThbAmount);
            const feeAmount = (amountBefore * deductionPercent) / 100;
            const finalAmount = amountBefore - feeAmount;
            const toCurrencyFactor = finalCurrency === 'MMK' ? Number(latestExchangeRate.thbToMmk) : 1;
            return {
              description: `${payout.platformAccount.platform} payout ${payout.payoutMonth.toISOString().slice(0, 10)}`,
              unitPrice: amountBefore * toCurrencyFactor,
              amountBeforeDeduction: amountBefore * toCurrencyFactor,
              feePercent: deductionPercent,
              feeAmount: feeAmount * toCurrencyFactor,
              finalAmount: finalAmount * toCurrencyFactor,
            };
          }),
        },
      },
      include: {
        client: true,
        lineItems: true,
      },
    });

    await Promise.all(
      clientPayouts.map((payout) =>
        prisma.invoicePayout.create({
          data: {
            invoiceId: invoice.id,
            payoutId: payout.id,
          },
        })
      )
    );

    const pdfPath = await generateInvoicePdf({
      invoiceNumber: invoice.invoiceNumber,
      issueDate: invoice.issueDate.toISOString().slice(0, 10),
      client: {
        name: client.name,
        phone: client.contactPhone,
        email: client.contactEmail,
        address: client.address,
      },
      lineItems: invoice.lineItems.map((item) => ({
        description: item.description,
        amountBeforeDeduction: Number(item.amountBeforeDeduction),
        feePercent: Number(item.feePercent),
        feeAmount: Number(item.feeAmount),
        finalAmount: Number(item.finalAmount),
        currency: finalCurrency,
      })),
      totals: {
        subtotal: Number(invoice.subtotalAmount),
        totalDeductions: Number(invoice.deductionAmount),
        grandTotal: Number(invoice.totalAmount),
        currency: finalCurrency,
      },
    });

    const updated = await prisma.invoice.update({
      where: { id: invoice.id },
      data: { pdfPath, status: 'ISSUED' },
      include: {
        client: true,
        lineItems: true,
      },
    });

    results.push(updated);
  }

  return results;
}
