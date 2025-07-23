import React, { createContext, useContext, useState } from 'react'
import type { HerculesConfig, HerculesContextValue, CyberpunkTheme, EffectSettings, AnimationSettings } from '../types'

const defaultConfig: HerculesConfig = {
  theme: {
    primaryColor: 'cyber-blue',
    accentColor: 'neon-green',
    backgroundVariant: 'matrix-rain',
    glowIntensity: 'medium',
    scanlineSpeed: 'normal'
  },
  effects: {
    enableParticles: true,
    enableMatrixRain: true,
    enableGlowEffects: true,
    enable3DHover: true,
    enableScanlines: true,
    particleDensity: 'medium',
    matrixRainDensity: 'normal'
  },
  animations: {
    globalSpeed: 1,
    easing: 'ease-in-out',
    enableReducedMotion: false,
    hoverScale: 1.05,
    transitionDuration: 300
  },
  layout: {
    sidebarCollapsible: true,
    sidebarDefaultState: 'expanded',
    gridSpacing: 'normal',
    borderRadius: 'medium'
  }
}

const HerculesContext = createContext<HerculesContextValue | null>(null)

interface HerculesProviderProps {
  children: React.ReactNode
  config?: Partial<HerculesConfig>
}

export function HerculesProvider({ children, config: userConfig }: HerculesProviderProps) {
  const [config, setConfig] = useState<HerculesConfig>({
    ...defaultConfig,
    ...userConfig,
    theme: { ...defaultConfig.theme, ...userConfig?.theme },
    effects: { ...defaultConfig.effects, ...userConfig?.effects },
    animations: { ...defaultConfig.animations, ...userConfig?.animations },
    layout: { ...defaultConfig.layout, ...userConfig?.layout }
  })

  const updateConfig = (newConfig: Partial<HerculesConfig>) => {
    setConfig(prev => ({
      ...prev,
      ...newConfig,
      theme: { ...prev.theme, ...newConfig.theme },
      effects: { ...prev.effects, ...newConfig.effects },
      animations: { ...prev.animations, ...newConfig.animations },
      layout: { ...prev.layout, ...newConfig.layout }
    }))
  }

  const contextValue: HerculesContextValue = {
    config,
    updateConfig,
    theme: config.theme,
    effects: config.effects,
    animations: config.animations
  }

  return (
    <HerculesContext.Provider value={contextValue}>
      {children}
    </HerculesContext.Provider>
  )
}

export function useHerculesContext(): HerculesContextValue {
  const context = useContext(HerculesContext)
  if (!context) {
    throw new Error('useHerculesContext must be used within a HerculesProvider')
  }
  return context
}