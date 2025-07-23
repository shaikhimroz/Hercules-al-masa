import React, { useState, useEffect } from 'react'
import { Database, BarChart3, Target, Plus, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Widget {
  config: {
    dataSource?: string
    valueField?: string
    xAxisField?: string
    yAxisField?: string
    displayMode?: 'single' | 'multiple' | 'xy-chart' | 'trend'
    filters?: Record<string, any>
  }
}

interface ValueSelectorProps {
  dataSource: string
  widget: Widget
  onUpdate: (config: Partial<Widget['config']>) => void
}

// Available fields by data source
const DATA_FIELDS = {
  facilities: [
    { id: 'name', label: 'Facility Name', type: 'string' },
    { id: 'status', label: 'Status', type: 'string' },
    { id: 'dailyProduction', label: 'Daily Production', type: 'number' },
    { id: 'efficiency', label: 'Efficiency %', type: 'number' },
    { id: 'location', label: 'Location', type: 'string' },
    { id: 'lastUpdated', label: 'Last Updated', type: 'datetime' }
  ],
  metrics: [
    { id: 'metricType', label: 'Metric Type', type: 'string' },
    { id: 'value', label: 'Value', type: 'number' },
    { id: 'unit', label: 'Unit', type: 'string' },
    { id: 'timestamp', label: 'Timestamp', type: 'datetime' }
  ],
  alerts: [
    { id: 'severity', label: 'Severity', type: 'string' },
    { id: 'message', label: 'Message', type: 'string' },
    { id: 'isActive', label: 'Is Active', type: 'boolean' },
    { id: 'createdAt', label: 'Created At', type: 'datetime' }
  ],
  energy: [
    { id: 'consumption', label: 'Consumption (kWh)', type: 'number' },
    { id: 'efficiency', label: 'Efficiency %', type: 'number' },
    { id: 'cost', label: 'Cost ($)', type: 'number' },
    { id: 'source', label: 'Energy Source', type: 'string' },
    { id: 'timestamp', label: 'Timestamp', type: 'datetime' }
  ],
  quality: [
    { id: 'ph', label: 'pH Level', type: 'number' },
    { id: 'turbidity', label: 'Turbidity', type: 'number' },
    { id: 'chlorine', label: 'Chlorine Level', type: 'number' },
    { id: 'temperature', label: 'Temperature', type: 'number' },
    { id: 'timestamp', label: 'Timestamp', type: 'datetime' }
  ],
  maintenance: [
    { id: 'equipmentId', label: 'Equipment ID', type: 'string' },
    { id: 'status', label: 'Status', type: 'string' },
    { id: 'lastMaintenance', label: 'Last Maintenance', type: 'datetime' },
    { id: 'nextScheduled', label: 'Next Scheduled', type: 'datetime' },
    { id: 'priority', label: 'Priority', type: 'string' }
  ]
}

export function ValueSelector({ dataSource, widget, onUpdate }: ValueSelectorProps) {
  const [availableFields, setAvailableFields] = useState<any[]>([])
  const [multipleValues, setMultipleValues] = useState<string[]>([])

  useEffect(() => {
    setAvailableFields(DATA_FIELDS[dataSource as keyof typeof DATA_FIELDS] || [])
  }, [dataSource])

  const displayMode = widget.config.displayMode || 'single'
  const isMultipleMode = displayMode === 'multiple'
  const isXYMode = displayMode === 'xy-chart'

  const handleValueFieldChange = (fieldId: string) => {
    if (isMultipleMode) {
      const updatedValues = multipleValues.includes(fieldId)
        ? multipleValues.filter(v => v !== fieldId)
        : [...multipleValues, fieldId]
      setMultipleValues(updatedValues)
      onUpdate({ valueField: updatedValues.join(',') })
    } else {
      onUpdate({ valueField: fieldId })
    }
  }

  const addMultipleValue = () => {
    setMultipleValues([...multipleValues, ''])
  }

  const removeMultipleValue = (index: number) => {
    const updated = multipleValues.filter((_, i) => i !== index)
    setMultipleValues(updated)
    onUpdate({ valueField: updated.join(',') })
  }

  const getFieldIcon = (type: string) => {
    switch (type) {
      case 'number': return <BarChart3 size={14} className="text-cyan-400" />
      case 'string': return <Database size={14} className="text-green-400" />
      case 'datetime': return <Target size={14} className="text-purple-400" />
      case 'boolean': return <Target size={14} className="text-orange-400" />
      default: return <Database size={14} className="text-slate-400" />
    }
  }

  return (
    <div className="space-y-4">
      {/* Single Value Mode */}
      {displayMode === 'single' && (
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Value Field
          </label>
          <select
            value={widget.config.valueField || ''}
            onChange={(e) => onUpdate({ valueField: e.target.value })}
            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="">Select field...</option>
            {availableFields.map((field) => (
              <option key={field.id} value={field.id}>
                {field.label} ({field.type})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Multiple Values Mode */}
      {isMultipleMode && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-slate-300">
              Value Fields
            </label>
            <button
              onClick={addMultipleValue}
              className="text-xs px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded hover:bg-cyan-500/30 flex items-center gap-1"
            >
              <Plus size={12} />
              Add Field
            </button>
          </div>

          <div className="space-y-2">
            {availableFields.filter(f => f.type === 'number').map((field) => (
              <label key={field.id} className="flex items-center gap-3 p-2 rounded border border-slate-700/50 hover:border-slate-600/50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={widget.config.valueField?.split(',').includes(field.id) || false}
                  onChange={() => handleValueFieldChange(field.id)}
                  className="rounded border-slate-600 bg-slate-800 text-cyan-500 focus:ring-cyan-500"
                />
                <div className="flex items-center gap-2 flex-1">
                  {getFieldIcon(field.type)}
                  <span className="text-sm text-slate-200">{field.label}</span>
                  <span className="text-xs text-slate-500">({field.type})</span>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* XY Chart Mode */}
      {isXYMode && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              X-Axis Field
            </label>
            <select
              value={widget.config.xAxisField || ''}
              onChange={(e) => onUpdate({ xAxisField: e.target.value })}
              className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="">Select X-axis field...</option>
              {availableFields.map((field) => (
                <option key={field.id} value={field.id}>
                  {field.label} ({field.type})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Y-Axis Field
            </label>
            <select
              value={widget.config.yAxisField || ''}
              onChange={(e) => onUpdate({ yAxisField: e.target.value })}
              className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="">Select Y-axis field...</option>
              {availableFields.filter(f => f.type === 'number').map((field) => (
                <option key={field.id} value={field.id}>
                  {field.label} ({field.type})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Trend Mode */}
      {displayMode === 'trend' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Time Field
            </label>
            <select
              value={widget.config.xAxisField || ''}
              onChange={(e) => onUpdate({ xAxisField: e.target.value })}
              className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="">Select time field...</option>
              {availableFields.filter(f => f.type === 'datetime').map((field) => (
                <option key={field.id} value={field.id}>
                  {field.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Value Field
            </label>
            <select
              value={widget.config.valueField || ''}
              onChange={(e) => onUpdate({ valueField: e.target.value })}
              className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-lg text-slate-200 focus:outline-none focus:border-cyan-500"
            >
              <option value="">Select value field...</option>
              {availableFields.filter(f => f.type === 'number').map((field) => (
                <option key={field.id} value={field.id}>
                  {field.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Data Preview */}
      {widget.config.valueField && (
        <div className="mt-4 p-3 bg-slate-800/30 rounded-lg border border-slate-700/50">
          <h4 className="text-sm font-medium text-slate-300 mb-2">Data Preview</h4>
          <div className="text-xs text-slate-400">
            {displayMode === 'single' && `Monitoring: ${widget.config.valueField}`}
            {isMultipleMode && `Monitoring ${widget.config.valueField.split(',').length} values`}
            {isXYMode && `Chart: ${widget.config.xAxisField} vs ${widget.config.yAxisField}`}
            {displayMode === 'trend' && `Trend: ${widget.config.valueField} over ${widget.config.xAxisField}`}
          </div>
        </div>
      )}
    </div>
  )
}