import React from 'react'
import { cn } from '../../lib/utils'
import type { HolographicGaugeProps } from '../../types'

export function HolographicGauge({
  value,
  max,
  min = 0,
  label,
  unit,
  size = 'md',
  color = 'cyber-blue',
  showScanline = true,
  showPercentage = true,
  animated = true,
  className
}: HolographicGaugeProps) {
  const percentage = ((value - min) / (max - min)) * 100
  
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24', 
    lg: 'w-32 h-32',
    xl: 'w-40 h-40'
  }
  
  const colorMap = {
    'cyber-blue': '#00ffff',
    'electric-blue': '#0080ff',
    'neon-green': '#00ff88',
    'neon-orange': '#ff8000',
    'cyber-purple': '#8000ff',
    'cyber-red': '#ff4444',
    'cyber-pink': '#ff00ff',
    'matrix-green': '#00ff00',
    'hologram-blue': '#4fa8da'
  }
  
  const gaugeColor = colorMap[color]
  const radius = size === 'sm' ? 28 : size === 'md' ? 44 : size === 'lg' ? 60 : 76
  const strokeWidth = size === 'sm' ? 3 : size === 'md' ? 4 : size === 'lg' ? 5 : 6
  const normalizedRadius = radius - strokeWidth * 2
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDasharray = `${circumference} ${circumference}`
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className={cn('holographic-gauge relative inline-flex flex-col items-center gap-2', className)}>
      <div className={cn('relative', sizeClasses[size])}>
        {/* Background circle */}
        <svg className="transform -rotate-90 w-full h-full">
          <circle
            stroke="rgba(255, 255, 255, 0.1)"
            fill="transparent"
            strokeWidth={strokeWidth}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
          />
          {/* Progress circle */}
          <circle
            stroke={gaugeColor}
            fill="transparent"
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            style={{
              transition: animated ? 'stroke-dashoffset 0.8s ease-in-out' : 'none',
              filter: `drop-shadow(0 0 8px ${gaugeColor})`,
            }}
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className={cn(
            'font-mono font-bold',
            size === 'sm' ? 'text-xs' : size === 'md' ? 'text-sm' : size === 'lg' ? 'text-base' : 'text-lg'
          )} style={{ color: gaugeColor }}>
            {showPercentage ? `${Math.round(percentage)}%` : value}
          </div>
          {unit && !showPercentage && (
            <div className={cn(
              'text-slate-400 font-mono',
              size === 'sm' ? 'text-xs' : 'text-xs'
            )}>
              {unit}
            </div>
          )}
        </div>
        
        {/* Scanning line effect */}
        {showScanline && (
          <div className="gauge-scanline" />
        )}
      </div>
      
      {/* Label */}
      {label && (
        <div className={cn(
          'text-slate-300 font-medium text-center',
          size === 'sm' ? 'text-xs' : 'text-sm'
        )}>
          {label}
        </div>
      )}
    </div>
  )
}