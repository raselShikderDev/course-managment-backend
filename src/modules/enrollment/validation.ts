import { z } from "zod";

export const enrollmentSchema = z.object({
  courseId: z.coerce
    .number()
    .int("Valid courseId required")
    .min(1, "Valid courseId required"),
});