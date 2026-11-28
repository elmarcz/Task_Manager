import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Combines Tailwind's conditional classes and resolves style conflicts, allowing external classes to override base classes correctly.
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}