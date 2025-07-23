import { useState, useEffect, useContext } from 'react'
import type { CyberpunkTheme, UseHerculesThemeReturn } from '../types'

const defaultTheme: CyberpunkTheme = {
  primaryColor: 'cyber-blue',
  accentColor: 'neon-green',
  backgroundVariant: 'matrix-rain',
  glowIntensity: 'medium',
  scanlineSpeed: 'normal'
}

export function useHerculesTheme(): UseHerculesThemeReturn {
  const [theme, setThemeState] = useState<CyberpunkTheme>(defaultTheme)
  const [isDarkMode, setIsDarkMode] = useState(true)

  useEffect(() => {
    // Apply theme to CSS variables
    const root = document.documentElement
    
    // Apply dark mode class
    if (isDarkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    
    // Apply custom theme properties
    root.style.setProperty('--primary-cyber-color', `var(--${theme.primaryColor})`)
    root.style.setProperty('--accent-cyber-color', `var(--${theme.accentColor})`)
    
    // Apply glow intensity
    const intensityMap = {
      low: '0.2',
      medium: '0.4',
      high: '0.6'
    }
    root.style.setProperty('--glow-intensity', intensityMap[theme.glowIntensity])
    
    // Apply scanline speed
    const speedMap = {
      slow: '3s',
      normal: '2s',
      fast: '1s'
    }
    root.style.setProperty('--scanline-speed', speedMap[theme.scanlineSpeed])
    
  }, [theme, isDarkMode])

  const setTheme = (newTheme: Partial<CyberpunkTheme>) => {
    setThemeState(prev => ({ ...prev, ...newTheme }))
  }

  const resetTheme = () => {
    setThemeState(defaultTheme)
  }

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev)
  }

  return {
    theme,
    setTheme,
    resetTheme,
    isDarkMode,
    toggleDarkMode
  }
}