import { Response } from 'express';

export const sendSuccess = (
  res: Response,
  data: unknown,
  message = 'Request successful',
  statusCode = 200
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

export const sendError = (
  res: Response,
  message = 'Something went wrong',
  statusCode = 500,
  details?: unknown
) => {
  const response: Record<string, unknown> = {
    success: false,
    message,
  };

  if (details !== undefined) {
    response.details = details;
  }

  return res.status(statusCode).json(response);
};