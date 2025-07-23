import React from 'react'
import { cn } from '../../lib/utils'
import { getStatusColor } from '../../lib/utils'
import type { NetworkNodeProps } from '../../types'

export function NetworkNode({
  id,
  label,
  x,
  y,
  status,
  connections = [],
  data = {},
  size = 'md',
  interactive = true,
  onClick,
  onHover,
  ...props
}: NetworkNodeProps & React.HTMLAttributes<HTMLDivElement>) {
  const statusColor = getStatusColor(status)
  
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base'
  }

  const handleClick = () => {
    if (interactive && onClick) {
      onClick(id)
    }
  }

  const handleMouseEnter = () => {
    if (interactive && onHover) {
      onHover(id)
    }
  }

  return (
    <div
      className={cn(
        'network-node absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 flex items-center justify-center font-mono font-bold transition-all duration-200',
        sizeClasses[size],
        interactive && 'cursor-pointer hover:scale-110',
        status === 'operational' && 'bg-green-500/20 border-green-400 text-green-400',
        status === 'warning' && 'bg-orange-500/20 border-orange-400 text-orange-400',
        status === 'error' && 'bg-red-500/20 border-red-400 text-red-400',
        status === 'offline' && 'bg-slate-500/20 border-slate-400 text-slate-400',
        status === 'maintenance' && 'bg-purple-500/20 border-purple-400 text-purple-400'
      )}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        boxShadow: `0 0 15px ${statusColor}40`
      }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      {...props}
    >
      {/* Node content */}
      <span className="relative z-10">
        {label.substring(0, 2).toUpperCase()}
      </span>
      
      {/* Pulse animation for active status */}
      {status === 'operational' && (
        <div 
          className="absolute inset-0 rounded-full border-2 animate-ping"
          style={{ borderColor: statusColor }}
        />
      )}
      
      {/* Status indicator dot */}
      <div 
        className="absolute -top-1 -right-1 w-3 h-3 rounded-full border border-slate-900"
        style={{ backgroundColor: statusColor }}
      />
      
      {/* Tooltip on hover */}
      {interactive && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap border border-slate-600">
          <div className="font-semibold">{label}</div>
          <div className="text-slate-300">Status: {status}</div>
          {connections.length > 0 && (
            <div className="text-slate-300">Connections: {connections.length}</div>
          )}
          {Object.keys(data).length > 0 && (
            <div className="text-slate-300">
              {Object.entries(data).slice(0, 2).map(([key, value]) => (
                <div key={key}>{key}: {String(value)}</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}