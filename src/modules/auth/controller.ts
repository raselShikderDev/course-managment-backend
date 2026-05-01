import { Request, Response, NextFunction } from 'express';
import { authService } from './service';
import { sendSuccess } from '../../utils/response';

export const authController = {
  register: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { name, email, password } = req.body;
      const data = await authService.register(name, email, password);
      sendSuccess(res, data, 'Account created successfully', 201);
    } catch (err) {
      next(err);
    }
  },

  login: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password } = req.body;
      const data = await authService.login(email, password);
      sendSuccess(res, data, 'Login successful');
    } catch (err) {
      next(err);
    }
  },
};
