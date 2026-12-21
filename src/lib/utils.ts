import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { z } from "zod";

export const emailSchema = z.string().trim().email().max(254);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
