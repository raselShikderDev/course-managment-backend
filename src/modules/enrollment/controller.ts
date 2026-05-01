import { Request, Response, NextFunction } from 'express';
import { enrollmentService } from './service';
import { sendSuccess } from '../../utils/response';

export const enrollmentController = {
  getAll: async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      sendSuccess(res, await enrollmentService.getAll());
    } catch (err) { next(err); }
  },

  getMyEnrollments: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      sendSuccess(res, await enrollmentService.getByUser(req.user!.id));
    } catch (err) { next(err); }
  },

  enroll: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { courseId } = req.body;
      const enrollment = await enrollmentService.enroll(req.user!.id, Number(courseId));
      sendSuccess(res, enrollment, 'Enrolled successfully', 201);
    } catch (err) { next(err); }
  },
};
