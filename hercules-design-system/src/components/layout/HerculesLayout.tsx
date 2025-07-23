import React from 'react'
import { ParticleSystem } from '../effects/ParticleSystem'
import { MatrixRain } from '../effects/MatrixRain'
import { CyberGrid } from '../effects/CyberGrid'
import { CyberpunkSidebar } from './CyberpunkSidebar'
import { useHerculesContext } from '../../providers/HerculesProvider'
import type { SidebarItem } from '../../types'

interface HerculesLayoutProps {
  children: React.ReactNode
  sidebarItems?: SidebarItem[]
  showSidebar?: boolean
  backgroundVariant?: 'matrix-rain' | 'particle-field' | 'cyber-grid' | 'holographic' | 'minimal'
  className?: string
}

export function HerculesLayout({ 
  children, 
  sidebarItems = [],
  showSidebar = true,
  backgroundVariant = 'matrix-rain',
  className = '' 
}: HerculesLayoutProps) {
  const { theme, effects } = useHerculesContext()

  const renderBackgroundEffect = () => {
    if (!effects.enableMatrixRain && !effects.enableParticles) return null

    switch (backgroundVariant) {
      case 'matrix-rain':
        return effects.enableMatrixRain ? <MatrixRain density={effects.matrixRainDensity} /> : null
      case 'particle-field':
        return effects.enableParticles ? <ParticleSystem density={effects.particleDensity} /> : null
      case 'cyber-grid':
        return <CyberGrid />
      case 'holographic':
        return (
          <>
            {effects.enableParticles && <ParticleSystem density={effects.particleDensity} />}
            <CyberGrid />
          </>
        )
      case 'minimal':
        return null
      default:
        return (
          <>
            {effects.enableMatrixRain && <MatrixRain density={effects.matrixRainDensity} />}
            {effects.enableParticles && <ParticleSystem density={effects.particleDensity} />}
            <CyberGrid />
          </>
        )
    }
  }

  return (
    <div className={`h-screen overflow-hidden relative bg-slate-950 ${className}`}>
      {/* Animated Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {renderBackgroundEffect()}
      </div>

      <div className="flex h-full relative z-10">
        {/* Sidebar */}
        {showSidebar && (
          <CyberpunkSidebar 
            items={sidebarItems}
            defaultCollapsed={false}
          />
        )}

        {/* Main Content Area */}
        <main className={`flex-1 overflow-auto ${showSidebar ? 'ml-0' : ''}`}>
          <div className="min-h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}