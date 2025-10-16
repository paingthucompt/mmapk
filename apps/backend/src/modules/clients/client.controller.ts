import type { Request, Response } from 'express';
import { createClient, getClientById, listClients, updateClient, upsertClientSettings } from './client.service.js';

export async function listClientsController(_req: Request, res: Response) {
  const clients = await listClients();
  res.json({ clients });
}

export async function getClientController(req: Request, res: Response) {
  const clientId = Number(req.params.id);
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
