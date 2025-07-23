import React from 'react'

interface ScanningLinesProps {
  color?: string
  speed?: 'slow' | 'normal' | 'fast'
  intensity?: 'low' | 'medium' | 'high'
  direction?: 'horizontal' | 'vertical' | 'both'
  className?: string
}

export function ScanningLines({ 
  color = '#00ffff',
  speed = 'normal',
  intensity = 'medium',
  direction = 'horizontal',
  className = ''
}: ScanningLinesProps) {
  const speedMap = {
    slow: '3s',
    normal: '2s',
    fast: '1s'
  }
  
  const intensityMap = {
    low: '0.3',
    medium: '0.5',
    high: '0.8'
  }
  
  const animationDuration = speedMap[speed]
  const opacity = intensityMap[intensity]

  const horizontalLine = (
    <div
      className="absolute left-0 right-0 h-0.5"
      style={{
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
        animation: `cyber-scan ${animationDuration} linear infinite`,
        opacity: opacity,
        top: '0'
      }}
    />
  )

  const verticalLine = (
    <div
      className="absolute top-0 bottom-0 w-0.5"
      style={{
        background: `linear-gradient(180deg, transparent, ${color}, transparent)`,
        animation: `cyber-scan ${animationDuration} linear infinite`,
        opacity: opacity,
        left: '0',
        transform: 'rotate(90deg)',
        transformOrigin: 'center'
      }}
    />
  )

  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      {(direction === 'horizontal' || direction === 'both') && horizontalLine}
      {(direction === 'vertical' || direction === 'both') && verticalLine}
    </div>
  )
}