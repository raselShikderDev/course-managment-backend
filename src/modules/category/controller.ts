import { Request, Response, NextFunction } from 'express';
import { categoryService } from './service';
import { sendSuccess } from '../../utils/response';

export const categoryController = {
  getAll: async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      sendSuccess(res, await categoryService.getAll());
    } catch (err) { next(err); }
  },

  getById: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      sendSuccess(res, await categoryService.getById(Number(req.params.id)));
    } catch (err) { next(err); }
  },

  create: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { name, description } = req.body;
      sendSuccess(res, await categoryService.create(name, description), 'Category created', 201);
    } catch (err) { next(err); }
  },

  update: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { name, description } = req.body;
      sendSuccess(res, await categoryService.update(Number(req.params.id), { name, description }), 'Category updated');
    } catch (err) { next(err); }
  },

  delete: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await categoryService.delete(Number(req.params.id));
      sendSuccess(res, null, 'Category deleted');
    } catch (err) { next(err); }
  },
};
