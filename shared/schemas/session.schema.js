import { z } from "zod";

export const updateSessionSchema = z.object({
    name: z
        .string({ required_error: "Name is required" })
        .trim()
        .min(1, { message: "Name must be at least 1 character" })
        .max(30, { message: "Name cannot exceed 30 characters" }),
});