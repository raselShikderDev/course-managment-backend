import { Request, Response, NextFunction } from 'express';
import { userService } from './service';
import { sendSuccess } from '../../utils/response';

export const userController = {
  getAll: async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const users = await userService.getAll();
      sendSuccess(res, users);
    } catch (err) {
      next(err);
    }
  },

  getMe: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await userService.getById(req.user!.id);
      sendSuccess(res, user);
    } catch (err) {
      next(err);
    }
  },

  edit: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await userService.update(req.user!.id, req.body);
      sendSuccess(res, user, 'Profile updated');
    } catch (err) {
      next(err);
    }
  },
};
