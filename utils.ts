// lib/utils.ts
// Utility function for conditional class names (used throughout the components)
// This is typically already included in Lovable/shadcn projects

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
