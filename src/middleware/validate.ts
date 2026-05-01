import { Request, Response, NextFunction } from "express";
import { z } from "zod";

type Schema = z.ZodType<unknown>;

export const validateZod =
  (schema: Schema) =>
  (req: Request, _res: Response, next: NextFunction) => {

    console.log({
      "req.body in validatro: ": req.body
    });
    
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(result.error);
    }

    req.body = result.data;
    next();
  };