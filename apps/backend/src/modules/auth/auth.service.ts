import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';
import { ResetPurpose } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { env } from '../../config/env.js';
import { HttpError } from '../../utils/httpError.js';
import { issuePasswordResetToken } from './passwordReset.service.js';

interface AuthTokenPayload {
  userId: number;
  role: 'admin' | 'client';
  clientId?: number;
}

export async function authenticate(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw new HttpError(401, 'Invalid credentials');
  }

  if (user.status === 'INVITED') {
    throw new HttpError(403, 'Please activate your account using the invite link sent to your email');
  }

  if (user.status === 'INACTIVE') {
    throw new HttpError(403, 'Account has been deactivated. Contact an administrator.');
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    throw new HttpError(401, 'Invalid credentials');
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { lastLogin: new Date() },
  });

  const payload: AuthTokenPayload = {
    userId: user.id,
    role: user.role as 'admin' | 'client',
    clientId: user.clientId ?? undefined,
  };

  const tokenOptions: SignOptions = {};
  if (env.JWT_EXPIRES_IN) {
    tokenOptions.expiresIn = env.JWT_EXPIRES_IN as SignOptions['expiresIn'];
  }
  const accessToken = jwt.sign(payload, env.JWT_SECRET, tokenOptions);

  return {
    accessToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      clientId: user.clientId,
    },
  };
}

export function verifyToken(token: string): AuthTokenPayload {
  try {
    return jwt.verify(token, env.JWT_SECRET) as AuthTokenPayload;
  } catch (error) {
    throw new HttpError(401, 'Invalid or expired token', error);
  }
}

export async function initiatePasswordReset(email: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { issued: false };
  }

  if (user.status === 'INACTIVE') {
    // We silently ignore for inactive accounts to avoid leaking state.
    return { issued: false };
  }

  const result = await issuePasswordResetToken(user.id, ResetPurpose.FORGOT_PASSWORD, user.id, {
    email: user.email,
  });

  return { issued: true, token: result.token, expiresAt: result.expiresAt };
}
