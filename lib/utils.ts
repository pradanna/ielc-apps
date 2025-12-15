import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Fungsi ini menggabungkan class dengan logika (clsx)
// dan menghapus class tailwind yang bertabrakan (twMerge)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
