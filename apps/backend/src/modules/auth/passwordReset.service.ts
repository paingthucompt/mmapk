import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { Prisma, ResetPurpose } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { env } from '../../config/env.js';
import { HttpError } from '../../utils/httpError.js';
import { recordAuditLog } from '../auditLogs/auditLog.service.js';

const TOKEN_BYTES = 32;

function hashToken(token: string) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

async function persistResetToken(userId: number, purpose: ResetPurpose) {
  const token = crypto.randomBytes(TOKEN_BYTES).toString('hex');
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + env.PASSWORD_RESET_TOKEN_EXP_MINUTES * 60_000);

  await prisma.passwordResetToken.updateMany({
    where: {
      userId,
      usedAt: null,
    },
    data: {
      usedAt: new Date(),
    },
  });

  await prisma.passwordResetToken.create({
    data: {
      userId,
      tokenHash,
      purpose,
      expiresAt,
    },
  });

  return { token, expiresAt };
}

export async function issuePasswordResetToken(
  userId: number,
  purpose: ResetPurpose,
  performedByUserId?: number,
  metadata?: Record<string, unknown>
) {
  try {
    const result = await persistResetToken(userId, purpose);
    if (performedByUserId) {
      await recordAuditLog({
        performedByUserId,
        action: 'PASSWORD_RESET_TOKEN_ISSUED',
        entityType: 'User',
        entityId: userId,
        metadata: {
          purpose,
          ...metadata,
        },
      });
    }
    return result;
  } catch (error: unknown) {
    // Handle extremely rare unique constraint collision by retrying
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      return issuePasswordResetToken(userId, purpose, performedByUserId, metadata);
    }
    throw error;
  }
}

export async function completePasswordReset(token: string, newPassword: string) {
  const tokenHash = hashToken(token);
  const resetToken = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!resetToken) {
    throw new HttpError(400, 'Invalid or expired reset token');
  }

  if (resetToken.usedAt) {
    throw new HttpError(400, 'Reset token already used');
  }

  if (resetToken.expiresAt < new Date()) {
    throw new HttpError(400, 'Reset token expired');
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);

  const updatedUser = await prisma.user.update({
    where: { id: resetToken.userId },
    data: {
      passwordHash,
      status: 'ACTIVE',
      deactivatedAt: null,
    },
  });

  await prisma.passwordResetToken.update({
    where: { id: resetToken.id },
    data: { usedAt: new Date() },
  });

  await recordAuditLog({
    performedByUserId: updatedUser.id,
    action: 'PASSWORD_RESET_COMPLETED',
    entityType: 'User',
    entityId: updatedUser.id,
    metadata: {
      purpose: resetToken.purpose,
      email: updatedUser.email,
    },
  });

  return { userId: updatedUser.id };
}
