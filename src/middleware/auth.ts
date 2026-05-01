import { Request, Response, NextFunction } from 'express';
import { verifyToken, JwtPayload } from '../utils/jwt';
import { sendError } from '../utils/response';
import prisma from '../config/prisma';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload & { name: string; isActive: boolean };
    }
  }
}

export const protect = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      sendError(res, 'Unauthorized: No token provided', 401);
      return;
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, email: true, name: true, roleId: true, isActive: true },
    });

    if (!user || !user.isActive) {
      sendError(res, 'Unauthorized: User not found or inactive', 401);
      return;
    }

    req.user = user;
    next();
  } catch {
    sendError(res, 'Unauthorized: Invalid or expired token', 401);
  }
};

export const restrictTo = (...roles: number[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !roles.includes(req.user.roleId)) {
      sendError(res, 'Forbidden: Insufficient permissions', 403);
      return;
    }
    next();
  };
};
