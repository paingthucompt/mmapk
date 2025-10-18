import type { Request, Response } from 'express';
import { adminResetUserPassword, createUser, listUsers, updateUser } from './user.service.js';

export async function listUsersController(_req: Request, res: Response) {
  const users = await listUsers();
  res.json({ users });
}

export async function createUserController(req: Request, res: Response) {
  const actorId = req.user!.userId;
  const { user, resetToken, expiresAt, temporaryPassword, requiresApproval } = await createUser(req.body, actorId);
  res.status(201).json({
    user,
    resetToken,
    resetTokenExpiresAt: expiresAt?.toISOString(),
    temporaryPassword,
    requiresApproval,
  });
}

export async function updateUserController(req: Request, res: Response) {
  const actorId = req.user!.userId;
  const userId = Number(req.params.id);
  const updatedUser = await updateUser(userId, req.body, actorId);
  res.json({ user: updatedUser });
}

export async function adminResetUserPasswordController(req: Request, res: Response) {
  const actorId = req.user!.userId;
  const userId = Number(req.params.id);
  const result = await adminResetUserPassword(userId, actorId);
  res.json({ resetToken: result.token, resetTokenExpiresAt: result.expiresAt.toISOString(), email: result.email });
}
