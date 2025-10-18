import type { Request, Response } from 'express';
import { HttpError } from '../../utils/httpError.js';
import {
  createClient,
  getClientById,
  listClients,
  updateClient,
  updateClientSelfSettings,
  upsertClientSettings,
} from './client.service.js';

export async function listClientsController(_req: Request, res: Response) {
  const clients = await listClients();
  res.json({ clients });
}

export async function getClientController(req: Request, res: Response) {
  const clientId = Number(req.params.id);
  const client = await getClientById(clientId);
  res.json({ client });
}

export async function getClientSelfController(req: Request, res: Response) {
  const clientId = req.user?.clientId;
  if (!clientId) {
    throw new HttpError(400, 'Client account missing client assignment');
  }

  const client = await getClientById(clientId);
  res.json({ client });
}

export async function createClientController(req: Request, res: Response) {
  const client = await createClient(req.body);
  res.status(201).json({ client });
}

export async function updateClientController(req: Request, res: Response) {
  const clientId = Number(req.params.id);
  const client = await updateClient(clientId, req.body);
  res.json({ client });
}

export async function updateClientSettingsController(req: Request, res: Response) {
  const clientId = Number(req.params.id);
  const client = await upsertClientSettings(clientId, req.body);
  res.json({ client });
}

export async function updateClientSelfSettingsController(req: Request, res: Response) {
  const clientId = req.user?.clientId;
  if (!clientId) {
    throw new HttpError(400, 'Client account missing client assignment');
  }

  const client = await updateClientSelfSettings(clientId, req.user!.userId, req.body);
  res.json({ client });
}
