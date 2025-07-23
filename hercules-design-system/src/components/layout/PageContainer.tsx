import React from 'react'
import { ScanningLines } from '../effects/ScanningLines'

interface PageContainerProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  showScanlines?: boolean
  variant?: 'default' | 'elevated' | 'minimal'
  className?: string
}

export function PageContainer({ 
  children, 
  title, 
  subtitle, 
  showScanlines = false,
  variant = 'default',
  className = '' 
}: PageContainerProps) {
  const containerClasses = {
    default: 'p-6 min-h-full bg-slate-950/50',
    elevated: 'p-6 min-h-full bg-slate-900/30 backdrop-blur-sm border border-slate-700/30',
    minimal: 'p-4 min-h-full'
  }

  return (
    <div className={`relative ${containerClasses[variant]} ${className}`}>
      {showScanlines && <ScanningLines />}
      
      {(title || subtitle) && (
        <div className="mb-6 pb-4 border-b border-slate-700/30">
          {title && (
            <h1 className="text-2xl font-bold text-cyan-400 tracking-wide mb-2">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-slate-400 text-sm">
              {subtitle}
            </p>
          )}
        </div>
      )}
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}