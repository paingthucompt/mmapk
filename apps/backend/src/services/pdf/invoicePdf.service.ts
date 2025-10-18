import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';
import { env } from '../../config/env.js';

interface InvoicePdfPayload {
  invoiceNumber: string;
  issueDate: string;
  client: { name: string; phone?: string | null; email: string; address?: string | null };
  lineItems: Array<{
    description: string;
    amountBeforeDeduction: number;
    feePercent: number;
    feeAmount: number;
    finalAmount: number;
    currency: 'THB' | 'MMK' | 'USD';
  }>;
  totals: { subtotal: number; totalDeductions: number; grandTotal: number; currency: 'THB' | 'MMK' | 'USD' };
}

export async function generateInvoicePdf(payload: InvoicePdfPayload) {
  const outputDir = path.resolve(env.STORAGE_PATH);
  fs.mkdirSync(outputDir, { recursive: true });
  const fileName = `${payload.invoiceNumber}.pdf`;
  const filePath = path.join(outputDir, fileName);

  const doc = new PDFDocument({ size: 'A4', margin: 50 });
  const writeStream = fs.createWriteStream(filePath);
  doc.pipe(writeStream);

  doc.fontSize(18).text('Monthly Payout Invoice', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Invoice #: ${payload.invoiceNumber}`);
  doc.text(`Issue Date: ${payload.issueDate}`);
  doc.moveDown();
  doc.text(`Client: ${payload.client.name}`);
  if (payload.client.phone) doc.text(`Phone: ${payload.client.phone}`);
  doc.text(`Email: ${payload.client.email}`);
  if (payload.client.address) doc.text(`Address: ${payload.client.address}`);
  doc.moveDown();

  const tableTop = doc.y;
  const currency = payload.totals.currency;

  doc.font('Helvetica-Bold');
  doc.text('Description', 50, tableTop);
  doc.text(`Amount (${currency})`, 200, tableTop);
  doc.text('Fee %', 320, tableTop);
  doc.text(`Fee (${currency})`, 380, tableTop);
  doc.text(`Final (${currency})`, 470, tableTop);
  doc.font('Helvetica');

  doc.moveDown();
  doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();
  doc.moveDown(0.5);

  payload.lineItems.forEach((item) => {
    doc.text(item.description, 50, doc.y, { width: 140 });
    doc.text(item.amountBeforeDeduction.toFixed(2), 200);
    doc.text(`${item.feePercent.toFixed(2)}%`, 320);
    doc.text(item.feeAmount.toFixed(2), 380);
    doc.text(item.finalAmount.toFixed(2), 470);
    doc.moveDown();
  });

  doc.moveTo(350, doc.y).lineTo(550, doc.y).stroke();
  doc.moveDown();
  doc.text(`Subtotal: ${payload.totals.subtotal.toFixed(2)} ${currency}`, 350);
  doc.text(`Total deductions: ${payload.totals.totalDeductions.toFixed(2)} ${currency}`, 350);
  doc.font('Helvetica-Bold').text(`Grand total: ${payload.totals.grandTotal.toFixed(2)} ${currency}`, 350);
  doc.font('Helvetica');

  doc.moveDown(2);
  doc.fontSize(10).text('Generated automatically by the payout system.', { align: 'center' });
  doc.end();

  await new Promise<void>((resolve, reject) => {
    writeStream.on('finish', () => resolve());
    writeStream.on('error', (error) => reject(error));
  });

  return filePath;
}
