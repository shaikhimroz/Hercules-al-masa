import React from 'react'
import { cn } from '../../lib/utils'
import type { CyberpunkButtonProps } from '../../types'

export function CyberpunkButton({
  variant = 'primary',
  size = 'md',
  effect = 'none',
  isLoading = false,
  disabled = false,
  className,
  children,
  onClick,
  ...props
}: CyberpunkButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  
  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variantClasses = {
    primary: 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 hover:bg-cyan-500/30 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25',
    secondary: 'bg-slate-700/50 text-slate-300 border border-slate-600/50 hover:bg-slate-600/50 hover:border-slate-500 hover:text-slate-200',
    warning: 'bg-orange-500/20 text-orange-400 border border-orange-500/50 hover:bg-orange-500/30 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-500/25',
    danger: 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30 hover:border-red-400 hover:shadow-lg hover:shadow-red-500/25',
    ghost: 'text-slate-400 hover:text-cyan-400 hover:bg-slate-700/30'
  }
  
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg'
  }
  
  const effectClasses = {
    none: '',
    'energy-ripple': 'energy-button relative overflow-hidden',
    pulse: 'hover:animate-pulse',
    glow: 'hover:animate-[glow-pulse_2s_ease-in-out_infinite]'
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || isLoading) return
    
    // Add energy ripple effect on click
    if (effect === 'energy-ripple') {
      const button = e.currentTarget
      const ripple = document.createElement('div')
      const rect = button.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2
      
      ripple.style.width = ripple.style.height = size + 'px'
      ripple.style.left = x + 'px'
      ripple.style.top = y + 'px'
      ripple.className = 'absolute rounded-full bg-cyan-400/30 animate-ping pointer-events-none'
      
      button.appendChild(ripple)
      setTimeout(() => ripple.remove(), 600)
    }
    
    onClick?.(e)
  }

  return (
    <button
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        effectClasses[effect],
        className
      )}
      disabled={disabled || isLoading}
      onClick={handleClick}
      {...props}
    >
      {isLoading ? (
        <>
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}