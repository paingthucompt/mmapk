import type { Request, Response } from 'express';
import fs from 'node:fs';
import { generateMonthlyInvoices, getInvoiceById, listInvoices } from './invoice.service.js';

export async function listInvoicesController(req: Request, res: Response) {
  const clientId = req.user?.role === 'client' ? req.user.clientId : req.query.clientId ? Number(req.query.clientId) : undefined;
  const status = req.query.status as string | undefined;
  const invoices = await listInvoices({ clientId, status });
  res.json({ invoices });
}

export async function getInvoiceController(req: Request, res: Response) {
  const invoiceId = Number(req.params.id);
  const invoice = await getInvoiceById(invoiceId);
  if (req.user?.role === 'client' && invoice.clientId !== req.user.clientId) {
    res.status(403).json({ message: 'Insufficient permissions' });
    return;
  }
  res.json({ invoice });
}

export async function generateInvoicesController(req: Request, res: Response) {
  const { billingMonth } = req.body as { billingMonth: string };
  const invoices = await generateMonthlyInvoices(billingMonth, req.user!.userId);
  res.status(201).json({ invoices });
}

export async function downloadInvoicePdfController(req: Request, res: Response) {
  const invoiceId = Number(req.params.id);
  const invoice = await getInvoiceById(invoiceId);
  if (req.user?.role === 'client' && invoice.clientId !== req.user.clientId) {
    res.status(403).json({ message: 'Insufficient permissions' });
    return;
  }
  if (!invoice.pdfPath || !fs.existsSync(invoice.pdfPath)) {
    res.status(404).json({ message: 'PDF not found' });
    return;
  }
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename=${invoice.invoiceNumber}.pdf`);
  fs.createReadStream(invoice.pdfPath).pipe(res);
}
