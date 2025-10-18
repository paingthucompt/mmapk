import { Prisma } from '@prisma/client';
import { prisma } from '../../config/prisma.js';

export async function listAuditLogs() {
  return prisma.auditLog.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: {
      user: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
}

type AuditLogInput = {
  performedByUserId: number;
  action: string;
  entityType: string;
  entityId?: number;
  metadata?: Prisma.InputJsonValue | null;
};

export async function recordAuditLog(input: AuditLogInput) {
  await prisma.auditLog.create({
    data: {
      userId: input.performedByUserId,
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId,
      metadata: input.metadata ?? Prisma.JsonNull,
    },
  });
}
