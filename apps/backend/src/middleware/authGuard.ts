import type { NextFunction, Request, Response } from 'express';
import { verifyToken } from '../modules/auth/auth.service.js';
import { HttpError } from '../utils/httpError.js';

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: number;
        role: 'admin' | 'client';
        clientId?: number;
      };
    }
  }
}

export function authGuard(requiredRoles?: Array<'admin' | 'client'>) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      throw new HttpError(401, 'Authorization header missing');
    }

    const token = authHeader.substring(7);
    const payload = verifyToken(token);

    if (requiredRoles && !requiredRoles.includes(payload.role)) {
      throw new HttpError(403, 'Insufficient permissions');
    }

    req.user = payload;
    next();
  };
}
