import React, { useState, useEffect } from 'react'
import { X, Save, RefreshCw, Database, Wifi, Palette } from 'lucide-react'
import { SketchPicker } from 'react-color'
import { cn } from '@/lib/utils'
import { ChartConfig } from './EnhancedDashboardEditor'

interface SettingsPanelProps {
  isOpen: boolean
  onClose: () => void
  config: ChartConfig | null
  onSave: (config: ChartConfig) => void
}

const CHART_TYPES = [
  { value: 'line', label: 'Line Chart', description: 'Best for trends over time' },
  { value: 'bar', label: 'Bar Chart', description: 'Compare values across categories' },
  { value: 'area', label: 'Area Chart', description: 'Show volume and trends' },
  { value: 'pie', label: 'Pie Chart', description: 'Show proportions of a whole' },
  { value: 'scatter', label: 'Scatter Plot', description: 'Show correlation between variables' },
] as const

const DATA_SOURCES = [
  { 
    value: 'Database', 
    label: 'Database', 
    icon: Database,
    description: 'Historical data from main database',
    variables: ['temperature_sensor', 'pressure_gauge', 'flow_meter', 'level_indicator', 'ph_sensor', 'conductivity_meter']
  },
  { 
    value: 'OT', 
    label: 'OT Systems', 
    icon: Wifi,
    description: 'Real-time data from operational technology',
    variables: ['plc_data_01', 'scada_reading', 'fieldbus_sensor', 'modbus_device', 'ethernet_ip_data', 'profinet_tag']
  },
] as const

const REFRESH_INTERVALS = [
  { value: 1000, label: '1 second' },
  { value: 5000, label: '5 seconds' },
  { value: 10000, label: '10 seconds' },
  { value: 30000, label: '30 seconds' },
  { value: 60000, label: '1 minute' },
  { value: 300000, label: '5 minutes' },
]

const PRESET_COLORS = [
  '#00bcd4', '#4caf50', '#ff9800', '#f44336', '#9c27b0', '#2196f3',
  '#ffeb3b', '#e91e63', '#795548', '#607d8b', '#8bc34a', '#ffc107'
]

export function SettingsPanel({ isOpen, onClose, config, onSave }: SettingsPanelProps) {
  const [localConfig, setLocalConfig] = useState<ChartConfig | null>(null)
  const [showColorPicker, setShowColorPicker] = useState(false)

  // Update local config when prop config changes
  useEffect(() => {
    if (config) {
      setLocalConfig({ ...config })
    }
  }, [config])

  if (!isOpen || !localConfig) return null

  const handleSave = () => {
    onSave(localConfig)
    onClose()
  }

  const selectedDataSource = DATA_SOURCES.find(ds => ds.value === localConfig.dataSource)

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-slate-900 border border-slate-700/50 rounded-xl w-full max-w-2xl mx-4 shadow-2xl">
        {/* Header */}
        <div className="h-16 bg-slate-800/50 border-b border-slate-700/50 flex items-center justify-between px-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Palette className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-200">Chart Settings</h2>
              <p className="text-xs text-slate-400">Configure your chart widget</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-slate-300 flex items-center space-x-2">
                <span>Basic Information</span>
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Chart Title</label>
                <input
                  type="text"
                  value={localConfig.title}
                  onChange={(e) => setLocalConfig(prev => prev ? { ...prev, title: e.target.value } : null)}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 placeholder-slate-500 focus:border-cyan-500/50 focus:outline-none transition-colors"
                  placeholder="Enter chart title"
                />
              </div>
            </div>

            {/* Chart Type */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-slate-300">Chart Type</h3>
              
              <div className="grid grid-cols-1 gap-3">
                {CHART_TYPES.map((type) => (
                  <label key={type.value} className="cursor-pointer">
                    <input
                      type="radio"
                      name="chartType"
                      value={type.value}
                      checked={localConfig.chartType === type.value}
                      onChange={(e) => setLocalConfig(prev => prev ? { ...prev, chartType: e.target.value as any } : null)}
                      className="sr-only"
                    />
                    <div className={cn(
                      "p-4 border rounded-lg transition-all duration-200",
                      localConfig.chartType === type.value
                        ? "border-cyan-500/50 bg-cyan-500/10"
                        : "border-slate-600/50 bg-slate-800/30 hover:border-slate-500/50"
                    )}>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium text-slate-200">{type.label}</div>
                          <div className="text-sm text-slate-400">{type.description}</div>
                        </div>
                        <div className={cn(
                          "w-4 h-4 rounded-full border-2 transition-colors",
                          localConfig.chartType === type.value
                            ? "border-cyan-500 bg-cyan-500"
                            : "border-slate-500"
                        )} />
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Data Source */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-slate-300">Data Source</h3>
              
              <div className="grid grid-cols-1 gap-3">
                {DATA_SOURCES.map((source) => {
                  const Icon = source.icon
                  return (
                    <label key={source.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="dataSource"
                        value={source.value}
                        checked={localConfig.dataSource === source.value}
                        onChange={(e) => setLocalConfig(prev => prev ? { ...prev, dataSource: e.target.value as any } : null)}
                        className="sr-only"
                      />
                      <div className={cn(
                        "p-4 border rounded-lg transition-all duration-200",
                        localConfig.dataSource === source.value
                          ? "border-cyan-500/50 bg-cyan-500/10"
                          : "border-slate-600/50 bg-slate-800/30 hover:border-slate-500/50"
                      )}>
                        <div className="flex items-center space-x-3">
                          <Icon className={cn(
                            "w-5 h-5",
                            source.value === 'Database' ? "text-blue-400" : "text-orange-400"
                          )} />
                          <div className="flex-1">
                            <div className="font-medium text-slate-200">{source.label}</div>
                            <div className="text-sm text-slate-400">{source.description}</div>
                          </div>
                          <div className={cn(
                            "w-4 h-4 rounded-full border-2 transition-colors",
                            localConfig.dataSource === source.value
                              ? "border-cyan-500 bg-cyan-500"
                              : "border-slate-500"
                          )} />
                        </div>
                      </div>
                    </label>
                  )
                })}
              </div>

              {/* Variable Selection */}
              {selectedDataSource && (
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Variable/Tag Name</label>
                  <select
                    value={localConfig.variableName}
                    onChange={(e) => setLocalConfig(prev => prev ? { ...prev, variableName: e.target.value } : null)}
                    className="w-full px-4 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:border-cyan-500/50 focus:outline-none transition-colors"
                  >
                    {selectedDataSource.variables.map((variable) => (
                      <option key={variable} value={variable}>{variable}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Color Selection */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-slate-300">Chart Color</h3>
              
              <div className="space-y-3">
                {/* Preset Colors */}
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Preset Colors</label>
                  <div className="grid grid-cols-6 gap-2">
                    {PRESET_COLORS.map((color) => (
                      <button
                        key={color}
                        onClick={() => setLocalConfig(prev => prev ? { ...prev, color } : null)}
                        className={cn(
                          "w-10 h-10 rounded-lg border-2 transition-all duration-200 hover:scale-110",
                          localConfig.color === color
                            ? "border-white shadow-lg"
                            : "border-slate-600/50"
                        )}
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>

                {/* Custom Color Picker */}
                <div>
                  <button
                    onClick={() => setShowColorPicker(!showColorPicker)}
                    className="flex items-center space-x-2 px-4 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 hover:border-slate-500/50 transition-colors"
                  >
                    <div 
                      className="w-4 h-4 rounded border border-slate-500"
                      style={{ backgroundColor: localConfig.color }}
                    />
                    <span>Custom Color</span>
                  </button>

                  {showColorPicker && (
                    <div className="mt-3">
                      <SketchPicker
                        color={localConfig.color}
                        onChange={(color) => setLocalConfig(prev => prev ? { ...prev, color: color.hex } : null)}
                        styles={{
                          default: {
                            picker: {
                              backgroundColor: '#1f2937',
                              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                              border: '1px solid #374151'
                            }
                          }
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Refresh Settings */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-slate-300 flex items-center space-x-2">
                <RefreshCw className="w-4 h-4" />
                <span>Refresh Settings</span>
              </h3>
              
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Refresh Interval</label>
                <select
                  value={localConfig.refreshInterval}
                  onChange={(e) => setLocalConfig(prev => prev ? { ...prev, refreshInterval: parseInt(e.target.value) } : null)}
                  className="w-full px-4 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:border-cyan-500/50 focus:outline-none transition-colors"
                >
                  {REFRESH_INTERVALS.map((interval) => (
                    <option key={interval.value} value={interval.value}>{interval.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="h-16 bg-slate-800/50 border-t border-slate-700/50 flex items-center justify-between px-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-slate-400 hover:text-slate-200 transition-colors"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-all duration-200"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  )
}