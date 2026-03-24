/**
 * cn — class merging utility
 *
 * Combines clsx (conditional classes) + tailwind-merge (deduplication).
 * Use EVERYWHERE instead of manual string concatenation.
 *
 * ✅ cn('px-4', condition && 'bg-green-500', 'px-6')  → 'bg-green-500 px-6'
 * ❌ 'btn ' + (active ? 'active' : '')
 */
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
    return twMerge(clsx(inputs))
}
