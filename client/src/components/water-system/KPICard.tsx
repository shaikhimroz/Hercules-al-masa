import React from 'react'
import { TrendingUp, TrendingDown, Activity, Droplets, Zap, Gauge } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string
  unit?: string
  trend?: number
  icon: 'water' | 'pump' | 'energy' | 'flow' | 'gauge' | 'activity'
  color?: 'blue' | 'green' | 'orange' | 'purple' | 'cyan'
  subtitle?: string
}

const iconMap = {
  water: Droplets,
  pump: Activity,
  energy: Zap,
  flow: TrendingUp,
  gauge: Gauge,
  activity: Activity
}

const colorMap = {
  blue: 'from-blue-500/20 to-blue-600/20 border-blue-500/30 text-blue-400',
  green: 'from-green-500/20 to-green-600/20 border-green-500/30 text-green-400',
  orange: 'from-orange-500/20 to-orange-600/20 border-orange-500/30 text-orange-400',
  purple: 'from-purple-500/20 to-purple-600/20 border-purple-500/30 text-purple-400',
  cyan: 'from-cyan-500/20 to-cyan-600/20 border-cyan-500/30 text-cyan-400'
}

export function KPICard({ 
  title, 
  value, 
  unit, 
  trend, 
  icon, 
  color = 'cyan',
  subtitle 
}: KPICardProps) {
  const Icon = iconMap[icon]
  const colorClasses = colorMap[color]

  return (
    <div className={`relative bg-gradient-to-br ${colorClasses} border rounded-lg p-4 
                     backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-500/20 
                     transition-all duration-300 group overflow-hidden`}>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="w-full h-full bg-gradient-to-br from-cyan-500/10 to-transparent"></div>
      </div>
      
      {/* Header */}
      <div className="flex items-center justify-between mb-2 relative z-10">
        <Icon className="h-5 w-5 text-cyan-400" />
        {trend !== undefined && (
          <div className={`flex items-center text-xs ${
            trend >= 0 ? 'text-green-400' : 'text-red-400'
          }`}>
            {trend >= 0 ? (
              <TrendingUp className="h-3 w-3 mr-1" />
            ) : (
              <TrendingDown className="h-3 w-3 mr-1" />
            )}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      
      {/* Value */}
      <div className="relative z-10">
        <div className="text-2xl font-bold text-white mb-1">
          {value}
          {unit && <span className="text-lg text-cyan-300 ml-1">{unit}</span>}
        </div>
        <div className="text-sm text-slate-300">{title}</div>
        {subtitle && (
          <div className="text-xs text-slate-400 mt-1">{subtitle}</div>
        )}
      </div>
      
      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/0 to-cyan-600/10 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  )
}