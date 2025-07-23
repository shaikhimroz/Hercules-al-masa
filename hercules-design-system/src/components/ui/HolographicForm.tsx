import React from 'react'
import { cn } from '../../lib/utils'
import { ScanningLines } from '../effects/ScanningLines'

interface HolographicFormProps {
  children: React.ReactNode
  title?: string
  showScanlines?: boolean
  className?: string
}

export function HolographicForm({ 
  children, 
  title, 
  showScanlines = true, 
  className 
}: HolographicFormProps) {
  return (
    <div className={cn('holographic relative p-6 rounded-lg', className)}>
      {showScanlines && <ScanningLines />}
      
      {title && (
        <div className="mb-6 pb-4 border-b border-cyan-500/30">
          <h2 className="text-xl font-bold text-cyan-400">{title}</h2>
        </div>
      )}
      
      <div className="space-y-4">
        {children}
      </div>
    </div>
  )
}