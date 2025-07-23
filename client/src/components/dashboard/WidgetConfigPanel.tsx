import React, { useState, useEffect } from 'react'
import { X, Database, BarChart3, Gauge, Monitor, Table, Palette, Clock, Target } from 'lucide-react'
import { ValueSelector } from './ValueSelector'
import { ThresholdEditor } from './ThresholdEditor'
import { ChartTypeSelector } from './ChartTypeSelector'
import { DisplayModeSelector } from './DisplayModeSelector'
import { cn } from '@/lib/utils'

interface Widget {
  id: string
  type: 'kpi' | 'chart' | 'gauge' | 'network' | 'table' | 'custom'
  title: string
  position: { x: number; y: number }
  size: { width: number; height: number }
  config: {
    dataSource?: string
    valueField?: string
    xAxisField?: string
    yAxisField?: string
    chartType?: 'line' | 'bar' | 'pie' | 'donut' | 'area' | 'scatter'
    refreshInterval?: number
    thresholds?: Array<{ value: number; color: string; label: string }>
    displayMode?: 'single' | 'multiple' | 'xy-chart' | 'trend'
    filters?: Record<string, any>
  }
  data?: any[]
}

interface WidgetConfigPanelProps {
  widget: Widget
  onUpdate: (widget: Widget) => void
  onClose: () => void
}

const DATA_SOURCES = [
  { id: 'facilities', label: 'Facilities', icon: <Database size={16} /> },
  { id: 'metrics', label: 'Metrics', icon: <BarChart3 size={16} /> },
  { id: 'alerts', label: 'Alerts', icon: <Target size={16} /> },
  { id: 'energy', label: 'Energy', icon: <Gauge size={16} /> },
  { id: 'quality', label: 'Water Quality', icon: <Monitor size={16} /> },
  { id: 'maintenance', label: 'Maintenance', icon: <Table size={16} /> }
]

const REFRESH_INTERVALS = [
  { value: 5000, label: '5 seconds' },
  { value: 10000, label: '10 seconds' },
  { value: 30000, label: '30 seconds' },
  { value: 60000, label: '1 minute' },
  { value: 300000, label: '5 minutes' },
  { value: 900000, label: '15 minutes' }
]

export function WidgetConfigPanel({ widget, onUpdate, onClose }: WidgetConfigPanelProps) {
  const [localWidget, setLocalWidget] = useState<Widget>(widget)
  const [activeTab, setActiveTab] = useState<'data' | 'display' | 'thresholds' | 'advanced'>('data')

  useEffect(() => {
    setLocalWidget(widget)
  }, [widget])

  const handleUpdate = (updates: Partial<Widget>) => {
    const updatedWidget = { ...localWidget, ...updates }
    setLocalWidget(updatedWidget)
    onUpdate(updatedWidget)
  }

  const handleConfigUpdate = (configUpdates: Partial<Widget['config']>) => {
    handleUpdate({
      config: { ...localWidget.config, ...configUpdates }
    })
  }

  const getTypeIcon = () => {
    switch (localWidget.type) {
      case 'kpi': return <Target size={16} />
      case 'chart': return <BarChart3 size={16} />
      case 'gauge': return <Gauge size={16} />
      case 'network': return <Monitor size={16} />
      case 'table': return <Table size={16} />
      default: return <Database size={16} />
    }
  }

  return (
    <div className="h-full flex flex-col bg-slate-900/50">
      {/* Header */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {getTypeIcon()}
            <h3 className="font-semibold text-slate-200">Widget Configuration</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded hover:bg-slate-700/50 text-slate-400 hover:text-slate-200"
          >
            <X size={16} />
          </button>
        </div>

        {/* Widget Title */}
        <input
          type="text"
          value={localWidget.title}
          onChange={(e) => handleUpdate({ title: e.target.value })}
          className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          placeholder="Widget title..."
        />
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-700/50">
        <div className="flex">
          {[
            { id: 'data', label: 'Data', icon: <Database size={14} /> },
            { id: 'display', label: 'Display', icon: <Palette size={14} /> },
            { id: 'thresholds', label: 'Thresholds', icon: <Target size={14} /> },
            { id: 'advanced', label: 'Advanced', icon: <Clock size={14} /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                'px-4 py-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2',
                activeTab === tab.id
                  ? 'border-cyan-500 text-cyan-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {activeTab === 'data' && (
          <>
            {/* Data Source */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Data Source
              </label>
              <select
                value={localWidget.config.dataSource || ''}
                onChange={(e) => handleConfigUpdate({ dataSource: e.target.value })}
                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                <option value="">Select data source...</option>
                {DATA_SOURCES.map((source) => (
                  <option key={source.id} value={source.id}>
                    {source.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Value Selection */}
            {localWidget.config.dataSource && (
              <ValueSelector
                dataSource={localWidget.config.dataSource}
                widget={localWidget}
                onUpdate={handleConfigUpdate}
              />
            )}
          </>
        )}

        {activeTab === 'display' && (
          <>
            {/* Display Mode */}
            <DisplayModeSelector
              widgetType={localWidget.type}
              value={localWidget.config.displayMode || 'single'}
              onChange={(displayMode) => handleConfigUpdate({ displayMode })}
            />

            {/* Chart Type (for chart widgets) */}
            {localWidget.type === 'chart' && (
              <ChartTypeSelector
                value={localWidget.config.chartType || 'line'}
                onChange={(chartType) => handleConfigUpdate({ chartType })}
              />
            )}
          </>
        )}

        {activeTab === 'thresholds' && (
          <ThresholdEditor
            thresholds={localWidget.config.thresholds || []}
            onChange={(thresholds) => handleConfigUpdate({ thresholds })}
          />
        )}

        {activeTab === 'advanced' && (
          <>
            {/* Refresh Interval */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                <Clock size={14} className="inline mr-1" />
                Refresh Interval
              </label>
              <select
                value={localWidget.config.refreshInterval || 30000}
                onChange={(e) => handleConfigUpdate({ refreshInterval: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                {REFRESH_INTERVALS.map((interval) => (
                  <option key={interval.value} value={interval.value}>
                    {interval.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Widget Size */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Widget Size
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Width</label>
                  <input
                    type="number"
                    value={localWidget.size.width}
                    onChange={(e) => handleUpdate({
                      size: { ...localWidget.size, width: parseInt(e.target.value) }
                    })}
                    className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Height</label>
                  <input
                    type="number"
                    value={localWidget.size.height}
                    onChange={(e) => handleUpdate({
                      size: { ...localWidget.size, height: parseInt(e.target.value) }
                    })}
                    className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700/50">
        <div className="text-xs text-slate-500">
          Widget ID: {localWidget.id}
        </div>
      </div>
    </div>
  )
}