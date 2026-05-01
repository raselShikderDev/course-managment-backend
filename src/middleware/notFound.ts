import { Request, Response } from 'express';
import { sendError } from '../utils/response';

export const notFound = (_req: Request, res: Response) => {
  sendError(res, 'The requested route does not exist.', 404);
};