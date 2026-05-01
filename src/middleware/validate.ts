// import { Request, Response, NextFunction } from 'express';
// import { validationResult } from 'express-validator';
// import { sendError } from '../utils/response';

// export const validate = (req: Request, res: Response, next: NextFunction): void => {
//   const errors = validationResult(req);
//   if (!errors.isEmpty()) {
//     const messages = errors.array().map((e) => e.msg).join(', ');
//     sendError(res, messages, 422, errors.array());
//     return;
//   }
//   next();
// };


import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';

export const validate =
  (schema: ZodSchema<any>) =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      next(error);
    }
  };