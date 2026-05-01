import { Response } from 'express';

export const sendSuccess = (
  res: Response,
  data: unknown = null,
  message = 'Success',
  statusCode = 200
) => {
  return res.status(statusCode).json({ success: true, data, message });
};

export const sendError = (
  res: Response,
  message = 'Something went wrong',
  statusCode = 500,
  errors: unknown = null
) => {
  return res.status(statusCode).json({
    success: false,
    data: null,
    message,
    ...(errors ? { errors } : {}),
  });
};
