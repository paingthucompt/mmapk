import { Router } from 'express';
import { authGuard } from '../../middleware/authGuard.js';
import { createPayoutsController, getPayoutController, listPayoutsController } from './payout.controller.js';

const payoutRouter = Router();

payoutRouter.use(authGuard(['admin', 'client']));
payoutRouter.get('/', listPayoutsController);
payoutRouter.get('/:id', getPayoutController);
payoutRouter.post('/import', authGuard(['admin']), createPayoutsController);

export { payoutRouter };
