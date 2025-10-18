import { Router } from 'express';
import { forgotPasswordController, loginController, resetPasswordController } from './auth.controller.js';

const authRouter = Router();

authRouter.post('/login', loginController);
authRouter.post('/forgot-password', forgotPasswordController);
authRouter.post('/reset-password', resetPasswordController);

export { authRouter };
