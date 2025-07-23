import React, { useEffect, useRef } from 'react'

interface MatrixRainProps {
  density?: 'sparse' | 'normal' | 'dense'
  color?: string
  speed?: number
  className?: string
}

export function MatrixRain({ 
  density = 'normal',
  color = '#00ff88',
  speed = 1,
  className = ''
}: MatrixRainProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const densityMap = {
    sparse: 8,
    normal: 15,
    dense: 25
  }
  
  const dropCount = densityMap[density]

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Clear existing drops
    container.innerHTML = ''

    // Create matrix rain drops
    for (let i = 0; i < dropCount; i++) {
      const drop = document.createElement('div')
      drop.className = 'matrix-drop'
      drop.style.left = `${i * (100 / dropCount)}%`
      drop.style.height = `${Math.random() * 100 + 50}px`
      drop.style.background = `linear-gradient(to bottom, transparent, ${color}, transparent)`
      drop.style.animationDuration = `${(3 + Math.random() * 4) / speed}s`
      drop.style.animationDelay = `${Math.random() * 2}s`
      drop.style.opacity = `${Math.random() * 0.3 + 0.1}`
      
      container.appendChild(drop)
    }

    // Create additional scattered drops for more realistic effect
    for (let i = 0; i < dropCount / 2; i++) {
      const drop = document.createElement('div')
      drop.className = 'matrix-drop'
      drop.style.left = `${Math.random() * 100}%`
      drop.style.height = `${Math.random() * 80 + 30}px`
      drop.style.width = '1px'
      drop.style.background = `linear-gradient(to bottom, transparent, ${color}, transparent)`
      drop.style.animationDuration = `${(2 + Math.random() * 3) / speed}s`
      drop.style.animationDelay = `${Math.random() * 3}s`
      drop.style.opacity = `${Math.random() * 0.4 + 0.1}`
      
      container.appendChild(drop)
    }
  }, [dropCount, color, speed])

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      style={{ zIndex: 1 }}
    />
  )
}