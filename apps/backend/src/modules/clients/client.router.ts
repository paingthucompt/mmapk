import { Router } from 'express';
import { authGuard } from '../../middleware/authGuard.js';
import {
  createClientController,
  getClientController,
  listClientsController,
  updateClientController,
  updateClientSettingsController,
} from './client.controller.js';

const clientRouter = Router();

clientRouter.use(authGuard(['admin']));
clientRouter.get('/', listClientsController);
clientRouter.get('/:id', getClientController);
clientRouter.post('/', createClientController);
clientRouter.patch('/:id', updateClientController);
clientRouter.patch('/:id/settings', updateClientSettingsController);

export { clientRouter };
