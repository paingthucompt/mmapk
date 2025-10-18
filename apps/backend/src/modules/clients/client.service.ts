import { prisma } from '../../config/prisma.js';
import { HttpError } from '../../utils/httpError.js';
import { recordAuditLog } from '../auditLogs/auditLog.service.js';

type Currency = 'THB' | 'MMK';

type ClientInput = {
  name: string;
  contactEmail: string;
  contactPhone?: string;
  preferredCurrency: Currency;
  deductionPercent: number;
  address?: string;
};

export async function listClients() {
  return prisma.client.findMany({
    include: {
      platformAccounts: true,
    },
    orderBy: { name: 'asc' },
  });
}

export async function getClientById(clientId: number) {
  const client = await prisma.client.findUnique({
    where: { id: clientId },
    include: {
      platformAccounts: true,
      invoices: {
        orderBy: { issueDate: 'desc' },
        take: 12,
      },
    },
  });

  if (!client) {
    throw new HttpError(404, 'Client not found');
  }

  return client;
}

export async function createClient(data: ClientInput) {
  return prisma.client.create({
    data: {
      name: data.name,
      contactEmail: data.contactEmail,
      contactPhone: data.contactPhone,
      preferredCurrency: data.preferredCurrency,
      deductionPercent: data.deductionPercent,
      address: data.address,
    },
  });
}

export async function updateClient(clientId: number, data: Partial<ClientInput>) {
  return prisma.client.update({
    where: { id: clientId },
    data,
  });
}

export async function upsertClientSettings(
  clientId: number,
  payload: { preferredCurrency?: Currency; deductionPercent?: number; autoApproveInvites?: boolean }
) {
  return prisma.client.update({
    where: { id: clientId },
    data: {
      preferredCurrency: payload.preferredCurrency,
      deductionPercent: payload.deductionPercent,
      autoApproveInvites: payload.autoApproveInvites,
    },
  });
}

export async function updateClientSelfSettings(
  clientId: number,
  actorUserId: number,
  payload: { autoApproveInvites?: boolean }
) {
  if (payload.autoApproveInvites === undefined) {
    throw new HttpError(400, 'autoApproveInvites is required');
  }

  const client = await prisma.client.update({
    where: { id: clientId },
    data: {
      autoApproveInvites: payload.autoApproveInvites,
    },
  });

  await recordAuditLog({
    performedByUserId: actorUserId,
    action: 'CLIENT_AUTO_APPROVE_UPDATED',
    entityType: 'Client',
    entityId: client.id,
    metadata: {
      autoApproveInvites: payload.autoApproveInvites,
    },
  });

  return client;
}
