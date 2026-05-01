import { body } from 'express-validator';

export const courseValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 150 }).withMessage('Max 150 chars'),
  body('categoryId').isInt({ min: 1 }).withMessage('Valid categoryId required'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be >= 0'),
  body('durationHours').optional().isInt({ min: 0 }).withMessage('Must be >= 0'),
  body('lectures').optional().isInt({ min: 0 }).withMessage('Must be >= 0'),
  body('startAt').optional().isISO8601().withMessage('Invalid date'),
  body('endAt').optional().isISO8601().withMessage('Invalid date'),
];
