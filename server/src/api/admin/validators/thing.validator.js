import { z } from "zod";

export const thingIdParamSchema = z.object({
  thingId: z.string().regex(/^[a-f\d]{24}$/i, "Invalid id"),
});

export const createThingSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name is too long"),
  isPublished: z.boolean().default(false),
});

// Partial update; an empty body would be a no-op, so it is refused.
export const updateThingSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),
    isPublished: z.boolean().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, { message: "At least one field is required" });
