import { Router } from 'express';
import { authGuard } from '../../middleware/authGuard.js';
import {
  downloadInvoicePdfController,
  generateInvoicesController,
  getInvoiceController,
  listInvoicesController,
} from './invoice.controller.js';

const invoiceRouter = Router();

invoiceRouter.use(authGuard(['admin', 'client']));
invoiceRouter.get('/', listInvoicesController);
invoiceRouter.get('/:id', getInvoiceController);
invoiceRouter.get('/:id/pdf', downloadInvoicePdfController);
invoiceRouter.post('/generate', authGuard(['admin']), generateInvoicesController);

export { invoiceRouter };
