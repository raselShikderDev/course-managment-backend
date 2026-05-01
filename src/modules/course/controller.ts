import { Request, Response, NextFunction } from 'express';
import { courseService } from './service';
import { sendSuccess } from '../../utils/response';

export const courseController = {
  getAll: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const categoryId = req.query.categoryId ? Number(req.query.categoryId) : undefined;
      sendSuccess(res, await courseService.getAll(categoryId));
    } catch (err) { next(err); }
  },

  getById: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      sendSuccess(res, await courseService.getById(Number(req.params.id)));
    } catch (err) { next(err); }
  },

  create: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      sendSuccess(res, await courseService.create(req.body), 'Course created', 201);
    } catch (err) { next(err); }
  },

  update: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      sendSuccess(res, await courseService.update(Number(req.params.id), req.body), 'Course updated');
    } catch (err) { next(err); }
  },

  delete: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await courseService.delete(Number(req.params.id));
      sendSuccess(res, null, 'Course deleted');
    } catch (err) { next(err); }
  },
};
