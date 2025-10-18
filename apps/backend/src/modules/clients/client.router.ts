import { Router } from 'express';
import { authGuard } from '../../middleware/authGuard.js';
import {
  createClientController,
  getClientController,
  getClientSelfController,
  listClientsController,
  updateClientController,
  updateClientSettingsController,
  updateClientSelfSettingsController,
} from './client.controller.js';

const clientRouter = Router();

clientRouter.patch('/self/settings', authGuard(['client']), updateClientSelfSettingsController);
clientRouter.get('/self', authGuard(['client']), getClientSelfController);
clientRouter.get('/', authGuard(['admin']), listClientsController);
clientRouter.get('/:id', authGuard(['admin']), getClientController);
clientRouter.post('/', authGuard(['admin']), createClientController);
clientRouter.patch('/:id', authGuard(['admin']), updateClientController);
clientRouter.patch('/:id/settings', authGuard(['admin']), updateClientSettingsController);

export { clientRouter };
