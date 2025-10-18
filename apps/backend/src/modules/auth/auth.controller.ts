import type { Request, Response } from 'express';
import { env } from '../../config/env.js';
import { HttpError } from '../../utils/httpError.js';
import { authenticate, initiatePasswordReset } from './auth.service.js';
import { completePasswordReset } from './passwordReset.service.js';

export async function loginController(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string };
  const result = await authenticate(email, password);
  res.json(result);
}

export async function forgotPasswordController(req: Request, res: Response) {
  const { email } = req.body as { email?: string };
  if (!email) {
    throw new HttpError(400, 'Email is required');
  }

  const result = await initiatePasswordReset(email);
  const response: Record<string, unknown> = {
    message: 'If the account exists, a reset link has been generated.',
  };

  if (result.issued && result.expiresAt && env.NODE_ENV !== 'production') {
    response.resetToken = result.token;
    response.resetTokenExpiresAt = result.expiresAt.toISOString();
  }

  res.json(response);
}

export async function resetPasswordController(req: Request, res: Response) {
  const { token, password } = req.body as { token?: string; password?: string };
  if (!token || !password) {
    throw new HttpError(400, 'Token and password are required');
  }

  if (password.length < 8) {
    throw new HttpError(400, 'Password must be at least 8 characters long');
  }

  await completePasswordReset(token, password);

  res.json({ message: 'Password updated successfully' });
}
