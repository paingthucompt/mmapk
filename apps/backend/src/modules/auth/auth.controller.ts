import type { Request, Response } from 'express';
import { authenticate } from './auth.service.js';

export async function loginController(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string };
  const result = await authenticate(email, password);
  res.json(result);
}
