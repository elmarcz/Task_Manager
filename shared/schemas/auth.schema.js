import { z } from "zod";

export const registerSchema = z.object({
    username: z
        .string({ error: "Username is required" })
        .min(3, { message: "Username must be at least 3 characters long" })
        .max(30, { message: "Username must be under 30 characters" }),
    email: z.email({ error: "Email is required" }),
    password: z
        .string({ error: "Password is required" })
        .min(5, { message: "Password must be at least 5 characters long" })
        .max(50, { message: "Password must be under 50 characters" }),
});

export const loginSchema = z.object({
    email: z
        .email({ error: "Email is required" })
        .min(1, {
            message: "Email must be at least 1 character",
        }),
    password: z
        .string({ error: "Password is required" })
        .min(5, {
            message: "Password must be at least 5 characters",
        })
        .max(50, {
            message: "Password must be under 50 characters",
        }),
});

export const verifySchema = z.object({
    password: z
        .string({ error: "Password is required" })
        .min(5, {
            message: "Password must be at least 5 characters",
        })
        .max(50, {
            message: "Password must be under 50 characters",
        }),
});
