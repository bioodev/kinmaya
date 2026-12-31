import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import i18n from "@/i18n"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString(i18n.language || 'es', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function formatMayaDate(date: any): string {
  return `${date.tzolkin.tone} ${date.tzolkin.nahual} - ${date.haab.day} ${date.haab.month}`
}

export function formatLongCount(longCount: any): string {
  return `${longCount.baktun}.${longCount.katun}.${longCount.tun}.${longCount.winal}.${longCount.kin}`
}