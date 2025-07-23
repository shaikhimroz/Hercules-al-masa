import React from 'react'
import { cn } from '../../lib/utils'
import type { StatusIndicatorProps } from '../../types'

export function StatusIndicator({
  status,
  label,
  size = 'md',
  showPulse = false,
  showLabel = true,
  className
}: StatusIndicatorProps) {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4'
  }

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  }

  const statusConfig = {
    operational: {
      color: 'bg-green-400',
      textColor: 'text-green-400',
      defaultLabel: 'Operational'
    },
    warning: {
      color: 'bg-orange-400',
      textColor: 'text-orange-400',
      defaultLabel: 'Warning'
    },
    error: {
      color: 'bg-red-400',
      textColor: 'text-red-400',
      defaultLabel: 'Error'
    },
    offline: {
      color: 'bg-slate-400',
      textColor: 'text-slate-400',
      defaultLabel: 'Offline'
    },
    maintenance: {
      color: 'bg-purple-400',
      textColor: 'text-purple-400',
      defaultLabel: 'Maintenance'
    }
  }

  const config = statusConfig[status]
  const displayLabel = label || config.defaultLabel

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="relative">
        <div className={cn(
          'rounded-full',
          sizeClasses[size],
          config.color
        )} />
        {showPulse && status === 'operational' && (
          <div className={cn(
            'absolute inset-0 rounded-full animate-ping',
            config.color,
            'opacity-75'
          )} />
        )}
      </div>
      
      {showLabel && (
        <span className={cn(
          'font-medium',
          textSizeClasses[size],
          config.textColor
        )}>
          {displayLabel}
        </span>
      )}
    </div>
  )
}