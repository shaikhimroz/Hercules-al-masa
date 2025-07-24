import React, { useState, useEffect } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts'
import { Settings, Trash2, RefreshCw, Database, Wifi } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ChartConfig } from './EnhancedDashboardEditor'

interface ChartWidgetProps {
  config: ChartConfig
  onEdit: () => void
  onDelete: () => void
  isSelected: boolean
}

// Mock data generators for different data sources
const generateMockData = (variableName: string, dataSource: 'Database' | 'OT') => {
  const baseValue = variableName.includes('temperature') ? 25 : 
                   variableName.includes('pressure') ? 120 :
                   variableName.includes('flow') ? 850 :
                   variableName.includes('level') ? 75 : 100

  const variance = dataSource === 'OT' ? 15 : 10 // OT data more variable
  
  return Array.from({ length: 10 }, (_, i) => ({
    name: `Point ${i + 1}`,
    value: baseValue + (Math.random() - 0.5) * variance,
    timestamp: new Date(Date.now() - (9 - i) * 60000).toLocaleTimeString()
  }))
}

const CHART_COLORS = ['#00bcd4', '#4caf50', '#ff9800', '#f44336', '#9c27b0', '#2196f3']

export function ChartWidget({ config, onEdit, onDelete, isSelected }: ChartWidgetProps) {
  const [data, setData] = useState<any[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date())

  // Generate initial data and set up refresh interval
  useEffect(() => {
    const refreshData = () => {
      setIsRefreshing(true)
      
      // Simulate API delay
      setTimeout(() => {
        const newData = generateMockData(config.variableName, config.dataSource)
        setData(newData)
        setLastUpdated(new Date())
        setIsRefreshing(false)
      }, 500)
    }

    // Initial load
    refreshData()

    // Set up interval
    const interval = setInterval(refreshData, config.refreshInterval)

    return () => clearInterval(interval)
  }, [config.variableName, config.dataSource, config.refreshInterval])

  const renderChart = () => {
    const commonProps = {
      width: '100%',
      height: '100%',
      data
    }

    switch (config.chartType) {
      case 'line':
        return (
          <ResponsiveContainer {...commonProps}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f3f4f6'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={config.color} 
                strokeWidth={2}
                dot={{ fill: config.color, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: config.color, strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )

      case 'bar':
        return (
          <ResponsiveContainer {...commonProps}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f3f4f6'
                }} 
              />
              <Bar dataKey="value" fill={config.color} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )

      case 'area':
        return (
          <ResponsiveContainer {...commonProps}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f3f4f6'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={config.color} 
                fill={config.color}
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        )

      case 'scatter':
        return (
          <ResponsiveContainer {...commonProps}>
            <ScatterChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f3f4f6'
                }} 
              />
              <Scatter dataKey="value" fill={config.color} />
            </ScatterChart>
          </ResponsiveContainer>
        )

      case 'pie':
        return (
          <ResponsiveContainer {...commonProps}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill={config.color}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value.toFixed(1)}`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#f3f4f6'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        )

      default:
        return <div className="flex items-center justify-center h-full text-slate-400">Unsupported chart type</div>
    }
  }

  return (
    <div className={cn(
      "h-full bg-slate-800/50 border border-slate-700/50 rounded-lg overflow-hidden transition-all duration-200",
      isSelected && "border-cyan-500/50 shadow-lg shadow-cyan-500/20",
      "hover:border-slate-600/50 hover:shadow-lg hover:shadow-slate-900/20"
    )}>
      {/* Widget Header */}
      <div className="h-12 bg-slate-900/50 border-b border-slate-700/50 flex items-center justify-between px-4">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            {config.dataSource === 'Database' ? (
              <Database className="w-4 h-4 text-blue-400" />
            ) : (
              <Wifi className="w-4 h-4 text-orange-400" />
            )}
            <h3 className="text-sm font-medium text-slate-200 truncate">{config.title}</h3>
          </div>
          
          <div className="text-xs text-slate-500">
            {config.variableName}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {isRefreshing && (
            <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin" />
          )}
          
          <button
            onClick={onEdit}
            className="p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-slate-700/50 rounded transition-colors"
            title="Edit Chart"
          >
            <Settings className="w-4 h-4" />
          </button>
          
          <button
            onClick={onDelete}
            className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-700/50 rounded transition-colors"
            title="Delete Chart"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-[calc(100%-3rem)] p-4">
        {data.length > 0 ? (
          renderChart()
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <RefreshCw className="w-8 h-8 text-slate-500 animate-spin mx-auto mb-2" />
              <div className="text-sm text-slate-400">Loading data...</div>
            </div>
          </div>
        )}
      </div>

      {/* Status Footer */}
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-slate-900/70 backdrop-blur-sm flex items-center justify-between px-4 text-xs text-slate-500">
        <div className="flex items-center space-x-4">
          <span>Last updated: {lastUpdated.toLocaleTimeString()}</span>
          <span>•</span>
          <span>Refresh: {config.refreshInterval / 1000}s</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <div 
            className="w-2 h-2 rounded-full" 
            style={{ backgroundColor: config.color }}
          />
          <span className="capitalize">{config.chartType}</span>
        </div>
      </div>
    </div>
  )
}