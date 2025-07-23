import React from 'react'
import { cn } from '../../lib/utils'
import type { CyberpunkCardProps } from '../../types'

export function CyberpunkCard({ 
  variant = 'default', 
  animation = 'none', 
  glowColor = 'cyber-blue',
  className, 
  children,
  ...props 
}: CyberpunkCardProps & React.HTMLAttributes<HTMLDivElement>) {
  
  const baseClasses = 'rounded-lg border bg-card text-card-foreground shadow-sm transition-all duration-300'
  
  const variantClasses = {
    default: 'border-slate-700/50 bg-slate-900/50 backdrop-blur-sm',
    holographic: 'holographic border-cyan-500/30 bg-slate-900/30',
    elevated: 'border-slate-600/50 bg-slate-800/50 shadow-2xl shadow-cyan-500/10',
    minimal: 'border-slate-800/30 bg-slate-950/30'
  }
  
  const animationClasses = {
    none: '',
    'float-3d': 'hover:animate-[float-3d_3s_ease-in-out_infinite]',
    pulse: 'hover:animate-pulse',
    shimmer: 'hover:animate-[holographic-shimmer_3s_infinite]'
  }
  
  const glowClasses = {
    'cyber-blue': 'hover:shadow-cyan-500/20 hover:border-cyan-500/50',
    'electric-blue': 'hover:shadow-blue-500/20 hover:border-blue-500/50',
    'neon-green': 'hover:shadow-green-500/20 hover:border-green-500/50',
    'neon-orange': 'hover:shadow-orange-500/20 hover:border-orange-500/50',
    'cyber-purple': 'hover:shadow-purple-500/20 hover:border-purple-500/50',
    'cyber-red': 'hover:shadow-red-500/20 hover:border-red-500/50',
    'cyber-pink': 'hover:shadow-pink-500/20 hover:border-pink-500/50',
    'matrix-green': 'hover:shadow-green-400/20 hover:border-green-400/50',
    'hologram-blue': 'hover:shadow-blue-300/20 hover:border-blue-300/50'
  }

  return (
    <div
      className={cn(
        baseClasses,
        variantClasses[variant],
        animationClasses[animation],
        glowClasses[glowColor],
        'kpi-card-3d',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CyberpunkCardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 p-6", className)}
      {...props}
    />
  )
}

export function CyberpunkCardTitle({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "text-lg font-semibold leading-none tracking-tight text-cyan-400",
        className
      )}
      {...props}
    />
  )
}

export function CyberpunkCardDescription({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("text-sm text-slate-400", className)}
      {...props}
    />
  )
}

export function CyberpunkCardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("p-6 pt-0", className)} {...props} />
  )
}

export function CyberpunkCardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex items-center p-6 pt-0", className)}
      {...props}
    />
  )
}