import { Router } from 'express';
import { authGuard } from '../../middleware/authGuard.js';
import {
  createExchangeRateController,
  listExchangeRatesController,
  updateExchangeRateController,
} from './exchangeRate.controller.js';

const exchangeRateRouter = Router();

exchangeRateRouter.use(authGuard(['admin']));
exchangeRateRouter.get('/', listExchangeRatesController);
exchangeRateRouter.post('/', createExchangeRateController);
exchangeRateRouter.patch('/:id', updateExchangeRateController);

export { exchangeRateRouter };
