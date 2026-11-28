import { z } from "zod";

export const createTaskSchema = z.object({
    title: z
        .string({ required_error: "Title is required" })
        .trim()
        .min(1, { message: "Title must be at least 1 character" })
        .max(100, { message: "Title cannot exceed 100 characters" }),
    description: z
        .string({ required_error: "Description must be a string" })
        .trim()
        .min(1, { message: "Description must be at least 1 character" })
        .max(1000, { message: "Description cannot exceed 1000 characters" }),
    
    // Cambiamos z.iso.datetime() por una validación que acepte la fecha del input o sea opcional
    date: z.string().refine((val) => !val || !isNaN(Date.parse(val)), {
        message: "Invalid date format",
    }).optional(),
});