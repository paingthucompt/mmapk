import { Router } from 'express';
import { authGuard } from '../../middleware/authGuard.js';
import { adminDashboardController, clientDashboardController } from './dashboard.controller.js';

const dashboardRouter = Router();

dashboardRouter.get('/admin', authGuard(['admin']), adminDashboardController);
dashboardRouter.get('/client', authGuard(['client']), clientDashboardController);

export { dashboardRouter };
