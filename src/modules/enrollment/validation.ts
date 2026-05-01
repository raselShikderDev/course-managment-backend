import { body } from 'express-validator';

export const enrollmentValidation = [
  body('courseId').isInt({ min: 1 }).withMessage('Valid courseId required'),
];
