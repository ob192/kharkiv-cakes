import {clsx, type ClassValue} from "clsx"
import {twMerge} from "tailwind-merge"

/** Joins class names and lets the later Tailwind class win over a conflicting earlier one. */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
