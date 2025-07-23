import React from 'react'
import { cn } from '../../lib/utils'
import { formatMetricValue } from '../../lib/utils'
import { CyberpunkCard } from '../ui/CyberpunkCard'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface KPICardProps {
  title: string
  value: number
  unit?: string
  trend?: 'up' | 'down' | 'stable'
  trendValue?: number
  trendUnit?: string
  status?: 'operational' | 'warning' | 'error' | 'offline'
  icon?: React.ReactNode
  variant?: 'default' | 'minimal' | 'detailed'
  animated?: boolean
  className?: string
}

export function KPICard({
  title,
  value,
  unit,
  trend,
  trendValue,
  trendUnit = '%',
  status = 'operational',
  icon,
  variant = 'default',
  animated = true,
  className
}: KPICardProps) {
  const statusColors = {
    operational: 'text-green-400 border-green-500/30',
    warning: 'text-orange-400 border-orange-500/30',
    error: 'text-red-400 border-red-500/30',
    offline: 'text-slate-400 border-slate-500/30'
  }

  const trendColors = {
    up: 'text-green-400',
    down: 'text-red-400',
    stable: 'text-slate-400'
  }

  const trendIcons = {
    up: <TrendingUp size={16} />,
    down: <TrendingDown size={16} />,
    stable: <Minus size={16} />
  }

  const formattedValue = formatMetricValue(value, unit)

  if (variant === 'minimal') {
    return (
      <div className={cn('flex items-center gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-700/50', className)}>
        {icon && (
          <div className={cn('flex-shrink-0', statusColors[status])}>
            {icon}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="text-slate-400 text-xs font-medium truncate">{title}</div>
          <div className={cn('font-mono font-bold text-lg', statusColors[status])}>
            {formattedValue}
          </div>
        </div>
        {trend && trendValue !== undefined && (
          <div className={cn('flex items-center gap-1 text-xs', trendColors[trend])}>
            {trendIcons[trend]}
            <span>{Math.abs(trendValue)}{trendUnit}</span>
          </div>
        )}
      </div>
    )
  }

  return (
    <CyberpunkCard 
      variant="default" 
      animation={animated ? 'float-3d' : 'none'}
      className={cn('p-4', className)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon && (
            <div className={cn('flex-shrink-0', statusColors[status])}>
              {icon}
            </div>
          )}
          <h3 className="text-slate-300 text-sm font-medium truncate">{title}</h3>
        </div>
        
        {/* Status indicator */}
        <div className={cn('w-2 h-2 rounded-full', {
          'bg-green-400': status === 'operational',
          'bg-orange-400': status === 'warning', 
          'bg-red-400': status === 'error',
          'bg-slate-400': status === 'offline'
        })} />
      </div>

      {/* Main value */}
      <div className="mb-3">
        <div className={cn(
          'font-mono font-bold text-2xl',
          statusColors[status],
          animated && 'transition-all duration-300'
        )}>
          {formattedValue}
        </div>
      </div>

      {/* Trend indicator */}
      {trend && trendValue !== undefined && variant === 'detailed' && (
        <div className="flex items-center justify-between">
          <div className={cn('flex items-center gap-1 text-sm', trendColors[trend])}>
            {trendIcons[trend]}
            <span>
              {trend === 'up' ? '+' : trend === 'down' ? '-' : ''}
              {Math.abs(trendValue)}{trendUnit}
            </span>
          </div>
          <div className="text-slate-500 text-xs">vs last period</div>
        </div>
      )}

      {/* Progress bar for certain statuses */}
      {variant === 'detailed' && status !== 'offline' && (
        <div className="mt-3 pt-3 border-t border-slate-700/50">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Performance</span>
            <span>{Math.round((value / (value * 1.2)) * 100)}%</span>
          </div>
          <div className="w-full bg-slate-700/50 rounded-full h-1.5">
            <div 
              className={cn('h-1.5 rounded-full transition-all duration-500', {
                'bg-green-400': status === 'operational',
                'bg-orange-400': status === 'warning',
                'bg-red-400': status === 'error'
              })}
              style={{ width: `${Math.round((value / (value * 1.2)) * 100)}%` }}
            />
          </div>
        </div>
      )}
    </CyberpunkCard>
  )
}