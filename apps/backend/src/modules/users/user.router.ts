import { Router } from 'express';
import { authGuard } from '../../middleware/authGuard.js';
import {
  adminResetUserPasswordController,
  createUserController,
  listUsersController,
  updateUserController,
} from './user.controller.js';

const userRouter = Router();

userRouter.use(authGuard(['admin']));

userRouter.get('/', listUsersController);
userRouter.post('/', createUserController);
userRouter.patch('/:id', updateUserController);
userRouter.post('/:id/reset-password', adminResetUserPasswordController);

export { userRouter };
