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
