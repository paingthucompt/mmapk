import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import { ResetPurpose, type UserRole, type UserStatus } from '@prisma/client';
import { prisma } from '../../config/prisma.js';
import { HttpError } from '../../utils/httpError.js';
import { recordAuditLog } from '../auditLogs/auditLog.service.js';
import { issuePasswordResetToken } from '../auth/passwordReset.service.js';

type CreateUserInput = {
  name: string;
  email: string;
  role: UserRole;
  clientId?: number;
  invite?: boolean;
  temporaryPassword?: string;
};

type UpdateUserInput = {
  name?: string;
  role?: UserRole;
  clientId?: number | null;
  status?: UserStatus;
};

function requireClientIdIfNeeded(role: UserRole, clientId?: number | null) {
  if (role === 'client' && !clientId) {
    throw new HttpError(400, 'Client users require a clientId');
  }
}

export async function listUsers() {
  return prisma.user.findMany({
    include: {
      client: {
        select: { id: true, name: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function createUser(payload: CreateUserInput, actorUserId: number) {
  const { name, email, role, clientId, invite, temporaryPassword } = payload;

  requireClientIdIfNeeded(role, clientId);

  if (!invite && !temporaryPassword) {
    throw new HttpError(400, 'temporaryPassword is required when invite is false');
  }

  let clientRecord: { id: number; autoApproveInvites: boolean } | null = null;
  if (role === 'client') {
    clientRecord = await prisma.client.findUnique({
      where: { id: clientId! },
      select: { id: true, autoApproveInvites: true },
    });
    if (!clientRecord) {
      throw new HttpError(400, 'Client not found');
    }
  }

  const passwordToStore = temporaryPassword ?? cryptoRandomPassword();
  const passwordHash = await bcrypt.hash(passwordToStore, 12);
  const status: UserStatus = invite ? 'INVITED' : 'ACTIVE';

  const user = await prisma.user.create({
    data: {
      name,
      email,
      role,
      clientId: role === 'client' ? clientId : null,
      passwordHash,
      status,
    },
    include: {
      client: { select: { id: true, name: true } },
    },
  });

  await recordAuditLog({
    performedByUserId: actorUserId,
    action: 'USER_CREATED',
    entityType: 'User',
    entityId: user.id,
    metadata: {
      role: user.role,
      status: user.status,
      email: user.email,
    },
  });

  let resetToken: string | undefined;
  let expiresAt: Date | undefined;
  const autoApproveInvites = clientRecord?.autoApproveInvites ?? true;
  const requiresApproval = Boolean(invite && role === 'client' && !autoApproveInvites);

  if (invite && (!requiresApproval || role !== 'client')) {
    const result = await issuePasswordResetToken(user.id, ResetPurpose.INVITE, actorUserId, {
      email: user.email,
      autoApproveInvites,
    });
    resetToken = result.token;
    expiresAt = result.expiresAt;
  } else if (requiresApproval) {
    await recordAuditLog({
      performedByUserId: actorUserId,
      action: 'USER_INVITE_AWAITING_APPROVAL',
      entityType: 'User',
      entityId: user.id,
      metadata: {
        email: user.email,
        clientId: clientRecord?.id,
      },
    });
  }

  return {
    user,
    resetToken,
    expiresAt,
    temporaryPassword: invite ? undefined : passwordToStore,
    requiresApproval,
  };
}

export async function updateUser(userId: number, payload: UpdateUserInput, actorUserId: number) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  const data: {
    name?: string;
    role?: UserRole;
    clientId?: number | null;
    status?: UserStatus;
    deactivatedAt?: Date | null;
  } = {};

  if (payload.name !== undefined) {
    data.name = payload.name;
  }

  if (payload.role !== undefined) {
    requireClientIdIfNeeded(payload.role, payload.clientId ?? user.clientId);
    data.role = payload.role;
    data.clientId = payload.role === 'client' ? payload.clientId ?? user.clientId : null;
  } else if (payload.clientId !== undefined) {
    requireClientIdIfNeeded(user.role, payload.clientId);
    data.clientId = payload.clientId;
  }

  if (payload.status) {
    data.status = payload.status;
    if (payload.status === 'INACTIVE') {
      data.deactivatedAt = new Date();
    } else if (payload.status === 'ACTIVE' || payload.status === 'INVITED') {
      data.deactivatedAt = null;
    }
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data,
    include: {
      client: { select: { id: true, name: true } },
    },
  });

  await recordAuditLog({
    performedByUserId: actorUserId,
    action: 'USER_UPDATED',
    entityType: 'User',
    entityId: updatedUser.id,
    metadata: {
      role: updatedUser.role,
      status: updatedUser.status,
      email: updatedUser.email,
    },
  });

  return updatedUser;
}

export async function adminResetUserPassword(userId: number, actorUserId: number) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  const { token, expiresAt } = await issuePasswordResetToken(user.id, ResetPurpose.ADMIN_RESET, actorUserId, {
    email: user.email,
  });

  return { token, expiresAt, email: user.email };
}

function cryptoRandomPassword() {
  return crypto.randomBytes(9).toString('base64url');
}
