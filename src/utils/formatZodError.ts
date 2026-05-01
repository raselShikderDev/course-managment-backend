import { ZodError, ZodIssue } from 'zod';

export const formatZodError = (error: ZodError) => {
  return error.issues.map((issue: ZodIssue) => ({
    field: issue.path.join('.'),
    message: issue.message,
  }));
};