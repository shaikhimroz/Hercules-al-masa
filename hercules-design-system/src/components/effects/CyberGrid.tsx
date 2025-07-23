import React from 'react'

interface CyberGridProps {
  color?: string
  size?: number
  opacity?: number
  animated?: boolean
  className?: string
}

export function CyberGrid({ 
  color = '#00ffff',
  size = 50,
  opacity = 0.1,
  animated = true,
  className = ''
}: CyberGridProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${animated ? 'cyber-grid' : ''} ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')} 1px, transparent 1px),
          linear-gradient(90deg, ${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')} 1px, transparent 1px)
        `,
        backgroundSize: `${size}px ${size}px`,
        zIndex: 0
      }}
    />
  )
}