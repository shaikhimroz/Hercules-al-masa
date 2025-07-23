import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getStatusColor(status: string): string {
  switch (status.toLowerCase()) {
    case 'operational':
      return 'var(--status-operational)'
    case 'warning':
      return 'var(--status-warning)'
    case 'error':
    case 'critical':
      return 'var(--status-error)'
    case 'offline':
    case 'disconnected':
      return 'var(--status-offline)'
    case 'maintenance':
      return 'var(--status-maintenance)'
    default:
      return 'var(--cyber-blue)'
  }
}

export function formatMetricValue(value: number, unit?: string, decimals: number = 1): string {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(decimals)}M${unit ? ` ${unit}` : ''}`
  } else if (value >= 1000) {
    return `${(value / 1000).toFixed(decimals)}K${unit ? ` ${unit}` : ''}`
  } else {
    return `${value.toFixed(decimals)}${unit ? ` ${unit}` : ''}`
  }
}

export function generateParticles(count: number, width: number, height: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: `particle-${i}`,
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 2,
    vy: (Math.random() - 0.5) * 2,
    size: Math.random() * 3 + 1,
    opacity: Math.random() * 0.6 + 0.3,
    life: Math.random() * 200 + 100,
    maxLife: 300
  }))
}

export function hexToRgba(hex: string, alpha: number = 1): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  if (!result) return `rgba(0, 255, 255, ${alpha})`
  
  const r = parseInt(result[1], 16)
  const g = parseInt(result[2], 16)
  const b = parseInt(result[3], 16)
  
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}