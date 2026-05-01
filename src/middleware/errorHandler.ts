import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/AppError';
import { sendError } from '../utils/response';
import { env } from '../config/env';
import { ZodError, ZodIssue } from 'zod';
import jwt from 'jsonwebtoken';

export const errorHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  // 🔹 ZOD VALIDATION ERROR
  if (err instanceof ZodError) {
    const formatted = err.issues.map((issue: ZodIssue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));

    sendError(res, 'Invalid input data', 400, formatted);
    return;
  }

  // 🔹 CUSTOM APP ERROR
  if (err instanceof AppError) {
    sendError(res, err.message, err.statusCode);
    return;
  }

  // 🔹 PRISMA ERRORS
  const prismaError = err as any;

  if (prismaError?.code === 'P2002') {
    const field = prismaError.meta?.target?.[0] ?? 'field';
    sendError(
      res,
      `This ${field} is already in use. Please try another.`,
      409
    );
    return;
  }

  if (prismaError?.code === 'P2025') {
    sendError(res, 'The requested data was not found.', 404);
    return;
  }

  if (prismaError?.code === 'P2003') {
    sendError(
      res,
      'This action cannot be completed due to related data.',
      400
    );
    return;
  }

  // 🔹 JWT ERRORS
  if (err instanceof jwt.JsonWebTokenError) {
    sendError(res, 'Invalid authentication token. Please login again.', 401);
    return;
  }

  if (err instanceof jwt.TokenExpiredError) {
    sendError(res, 'Session expired. Please login again.', 401);
    return;
  }

  // 🔹 UNKNOWN ERROR
  console.error('Unhandled error:', err);

  sendError(
    res,
    env.NODE_ENV === 'production'
      ? 'Something went wrong. Please try again later.'
      : (err as Error)?.message || 'Unknown error',
    500
  );
};