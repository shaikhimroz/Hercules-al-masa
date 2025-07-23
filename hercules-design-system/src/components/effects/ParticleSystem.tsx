import React, { useEffect, useRef } from 'react'
import { useParticleSystem } from '../../hooks/useParticleSystem'
import type { ParticleSettings } from '../../types'

interface ParticleSystemProps {
  density?: 'low' | 'medium' | 'high'
  color?: string
  speed?: number
  size?: number
  className?: string
}

export function ParticleSystem({ 
  density = 'medium',
  color = '#00ffff',
  speed = 1,
  size = 2,
  className = ''
}: ParticleSystemProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  
  const densityMap = {
    low: 15,
    medium: 30,
    high: 50
  }
  
  const particleCount = densityMap[density]
  const { particles, updateSettings } = useParticleSystem()

  useEffect(() => {
    updateSettings({
      count: particleCount,
      speed,
      size,
      opacity: 0.6,
      color,
      trail: true
    })
  }, [density, color, speed, size, particleCount, updateSettings])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Initialize particles
    const particleArray: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      life: number
      maxLife: number
    }> = []

    for (let i = 0; i < particleCount; i++) {
      particleArray.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        size: Math.random() * size + 1,
        opacity: Math.random() * 0.6 + 0.3,
        life: Math.random() * 200 + 100,
        maxLife: 300
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Update and draw particles
      particleArray.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx
        particle.y += particle.vy
        particle.life--

        // Wrap around screen edges
        if (particle.x < 0) particle.x = canvas.width
        if (particle.x > canvas.width) particle.x = 0
        if (particle.y < 0) particle.y = canvas.height
        if (particle.y > canvas.height) particle.y = 0

        // Reset particle if life expired
        if (particle.life <= 0) {
          particle.x = Math.random() * canvas.width
          particle.y = Math.random() * canvas.height
          particle.life = particle.maxLife
          particle.opacity = Math.random() * 0.6 + 0.3
        }

        // Fade effect based on life
        const lifeRatio = particle.life / particle.maxLife
        const currentOpacity = particle.opacity * lifeRatio

        // Draw particle
        ctx.save()
        ctx.globalAlpha = currentOpacity
        ctx.fillStyle = color
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
        
        // Add glow effect
        ctx.shadowBlur = 10
        ctx.shadowColor = color
        ctx.fill()
        ctx.restore()

        // Draw connections between nearby particles
        particleArray.forEach((otherParticle, otherIndex) => {
          if (index !== otherIndex) {
            const dx = particle.x - otherParticle.x
            const dy = particle.y - otherParticle.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            
            if (distance < 100) {
              ctx.save()
              ctx.globalAlpha = (1 - distance / 100) * 0.2 * currentOpacity
              ctx.strokeStyle = color
              ctx.lineWidth = 0.5
              ctx.beginPath()
              ctx.moveTo(particle.x, particle.y)
              ctx.lineTo(otherParticle.x, otherParticle.y)
              ctx.stroke()
              ctx.restore()
            }
          }
        })
      })
      
      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [particleCount, color, speed, size])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 1 }}
    />
  )
}