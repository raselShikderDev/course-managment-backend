import { z } from "zod";

export const courseSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, "Title is required")
      .max(150, "Max 150 chars"),

    categoryId: z.coerce
      .number()
      .int("Valid categoryId required")
      .min(1, "Valid categoryId required"),

    price: z.coerce
      .number()
      .min(0, "Price must be >= 0")
      .optional(),

    durationHours: z.coerce
      .number()
      .int("Must be >= 0")
      .min(0, "Must be >= 0")
      .optional(),

    lectures: z.coerce
      .number()
      .int("Must be >= 0")
      .min(0, "Must be >= 0")
      .optional(),

    startAt: z
      .string()
      .datetime({ message: "Invalid date" })
      .optional(),

    endAt: z
      .string()
      .datetime({ message: "Invalid date" })
      .optional(),
  })
  .refine(
    (data) => {
      if (data.startAt && data.endAt) {
        return new Date(data.endAt) >= new Date(data.startAt);
      }
      return true;
    },
    {
      message: "endAt must be after startAt",
      path: ["endAt"],
    }
  );