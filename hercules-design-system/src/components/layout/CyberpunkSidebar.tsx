import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CyberpunkButton } from '../ui/CyberpunkButton'
import type { SidebarItem } from '../../types'

interface CyberpunkSidebarProps {
  items: SidebarItem[]
  defaultCollapsed?: boolean
  logoSrc?: string
  logoAlt?: string
  appName?: string
  appVersion?: string
  statusText?: string
  className?: string
  onItemClick?: (item: SidebarItem) => void
}

interface SidebarItemComponentProps {
  item: SidebarItem
  isCollapsed: boolean
  isActive: boolean
  onClick?: () => void
}

function SidebarItemComponent({ item, isCollapsed, isActive, onClick }: SidebarItemComponentProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
        isActive 
          ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-lg shadow-cyan-500/10' 
          : 'text-slate-300 hover:bg-slate-700/50 hover:text-cyan-300'
      }`}
    >
      <div className={`flex-shrink-0 ${isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-cyan-300'}`}>
        {item.icon}
      </div>
      {!isCollapsed && (
        <>
          <span className="font-medium text-sm tracking-wide transition-opacity duration-200 flex-1 text-left">
            {item.label}
          </span>
          {item.badge && (
            <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 text-xs rounded-full border border-cyan-500/30">
              {item.badge}
            </span>
          )}
        </>
      )}
      {isCollapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50 whitespace-nowrap border border-slate-600">
          {item.label}
          {item.badge && ` (${item.badge})`}
        </div>
      )}
      {isActive && (
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-transparent rounded-lg pointer-events-none" />
      )}
    </button>
  )
}

export function CyberpunkSidebar({ 
  items,
  defaultCollapsed = false,
  logoSrc,
  logoAlt = "Logo",
  appName = "HERCULES",
  appVersion = "v2.0",
  statusText = "NEURAL LINK ACTIVE",
  className = '',
  onItemClick
}: CyberpunkSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed)
  const [activeItemId, setActiveItemId] = useState<string | null>(items[0]?.id || null)

  const handleItemClick = (item: SidebarItem) => {
    setActiveItemId(item.id)
    onItemClick?.(item)
  }

  return (
    <div
      className={`transition-all duration-300 ease-in-out ${
        isCollapsed ? 'w-16' : 'w-64'
      } bg-slate-900/95 backdrop-blur-md border-r border-slate-700/50 relative ${className}`}
    >
      {/* Sidebar Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-700/50">
        <div className={`flex items-center gap-3 transition-opacity duration-200 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>
          {logoSrc && (
            <img 
              src={logoSrc} 
              alt={logoAlt} 
              className="h-8 w-auto object-contain"
              style={{ 
                filter: 'brightness(0) invert(1)',
                opacity: 0.95,
                imageRendering: 'crisp-edges'
              }}
            />
          )}
          <div>
            <div className="text-cyan-400 font-bold text-sm tracking-wider">{appName}</div>
            <div className="text-slate-400 text-xs">{appVersion}</div>
          </div>
        </div>
        
        <CyberpunkButton
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-slate-400 hover:text-cyan-400 p-1"
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </CyberpunkButton>
      </div>

      {/* Navigation Items */}
      <div className="p-3 space-y-1">
        {items.map((item) => (
          <SidebarItemComponent
            key={item.id}
            item={item}
            isCollapsed={isCollapsed}
            isActive={activeItemId === item.id}
            onClick={() => handleItemClick(item)}
          />
        ))}
      </div>

      {/* Sidebar Footer */}
      <div className="absolute bottom-4 left-0 right-0 px-3">
        <div className={`transition-opacity duration-200 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>
          <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-xs font-medium">{statusText}</span>
            </div>
            <div className="text-slate-400 text-xs">
              {items.length} items available
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}