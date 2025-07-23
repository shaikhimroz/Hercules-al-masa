import { useState, useCallback, useRef } from 'react'
import type { Particle, ParticleSettings, UseParticleSystemReturn } from '../types'
import { generateParticles } from '../lib/utils'

const defaultSettings: ParticleSettings = {
  count: 30,
  speed: 1,
  size: 2,
  opacity: 0.6,
  color: '#00ffff',
  trail: true
}

export function useParticleSystem(): UseParticleSystemReturn {
  const [particles, setParticles] = useState<Particle[]>([])
  const [settings, setSettings] = useState<ParticleSettings>(defaultSettings)
  const nextIdRef = useRef(0)

  const addParticle = useCallback((particleData: Partial<Particle>) => {
    const newParticle: Particle = {
      id: `particle-${nextIdRef.current++}`,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * settings.speed,
      vy: (Math.random() - 0.5) * settings.speed,
      size: settings.size,
      opacity: settings.opacity,
      color: settings.color,
      life: 100,
      maxLife: 200,
      ...particleData
    }
    
    setParticles(prev => [...prev, newParticle])
  }, [settings])

  const removeParticle = useCallback((id: string) => {
    setParticles(prev => prev.filter(particle => particle.id !== id))
  }, [])

  const clearParticles = useCallback(() => {
    setParticles([])
  }, [])

  const updateSettings = useCallback((newSettings: Partial<ParticleSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }))
    
    // If count changed, regenerate particles
    if (newSettings.count !== undefined) {
      const newParticles = generateParticles(
        newSettings.count,
        window.innerWidth,
        window.innerHeight
      ).map(p => ({ ...p, color: settings.color }))
      setParticles(newParticles)
    }
  }, [])

  return {
    particles,
    addParticle,
    removeParticle,
    clearParticles,
    updateSettings
  }
}