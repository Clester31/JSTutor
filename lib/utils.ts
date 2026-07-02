import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const difficultyStyles: Record<
  "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT",
  string
> = {
  BEGINNER: "bg-emerald-950/40 border border-emerald-500/50 hover:border-emerald-500/60 hover:bg-emerald-900/40 transition 150 ease-in-out cursor-pointer",
  INTERMEDIATE: "bg-yellow-950/40 border border-yellow-500/50 hover:border-yellow-500/60 hover:bg-yellow-900/40 transition 150 ease-in-out cursor-pointer",
  ADVANCED: "bg-orange-950/40 border border-orange-500/50 hover:border-orange-500/60 hover:bg-orange-900/40 transition 150 ease-in-out cursor-pointer",
  EXPERT: "bg-red-950/40 border border-red-500/50 hover:border-red-500/60 hover:bg-red-900/40 transition 150 ease-in-out cursor-pointer",
};