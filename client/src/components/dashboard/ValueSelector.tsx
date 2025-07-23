import React, { useState, useEffect } from 'react'
import { Database, BarChart3, Target, Plus, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mockDatabaseValues } from '@shared/mock-data'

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

// Group database values by category for organized selection
const getFieldsByCategory = () => {
  const categories: Record<string, any[]> = {}
  mockDatabaseValues.forEach(dbValue => {
    if (!categories[dbValue.category]) {
      categories[dbValue.category] = []
    }
    categories[dbValue.category].push({
      id: dbValue.id,
      label: dbValue.name,
      type: dbValue.type,
      unit: dbValue.unit,
      description: dbValue.description
    })
  })
  return categories
}

const DATA_FIELDS_BY_CATEGORY = getFieldsByCategory()

// Legacy data fields for backward compatibility
const LEGACY_DATA_FIELDS = {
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
  ]
}

export function ValueSelector({ dataSource, widget, onUpdate }: ValueSelectorProps) {
  const [availableFields, setAvailableFields] = useState<any[]>([])

  useEffect(() => {
    // Use new database values or fallback to legacy
    if (dataSource === 'database_values') {
      const allFields = Object.values(DATA_FIELDS_BY_CATEGORY).flat()
      setAvailableFields(allFields)
    } else {
      setAvailableFields(LEGACY_DATA_FIELDS[dataSource as keyof typeof LEGACY_DATA_FIELDS] || [])
    }
  }, [dataSource])

  const displayMode = widget.config.displayMode || 'single'
  const isMultipleMode = displayMode === 'multiple'
  const isXYMode = displayMode === 'xy-chart'

  const handleValueFieldChange = (fieldId: string) => {
    if (isMultipleMode) {
      const currentValues = (widget.config.valueField || '').split(',').filter(v => v)
      const updatedValues = currentValues.includes(fieldId)
        ? currentValues.filter(v => v !== fieldId)
        : [...currentValues, fieldId]
      onUpdate({ valueField: updatedValues.join(',') })
    } else {
      onUpdate({ valueField: fieldId })
    }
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
      {/* Enhanced Database Value Selection */}
      <div className="grid grid-cols-1 gap-4">
        {/* Category-based selection for database values */}
        {dataSource === 'database_values' && (
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-300 mb-2">
              <Database className="inline mr-2" size={16} />
              Database Values
            </label>
            
            {Object.entries(DATA_FIELDS_BY_CATEGORY).map(([category, fields]) => (
              <div key={category} className="border border-slate-700/50 rounded-lg p-3">
                <h4 className="text-sm font-medium text-cyan-400 mb-2">{category}</h4>
                <div className="grid grid-cols-1 gap-2">
                  {fields.map((field: any) => (
                    <label key={field.id} className="flex items-center gap-3 p-2 rounded border border-slate-800/50 hover:border-slate-600/50 cursor-pointer bg-slate-900/30">
                      <input
                        type={displayMode === 'multiple' ? 'checkbox' : 'radio'}
                        name="valueField"
                        checked={displayMode === 'multiple' 
                          ? (widget.config.valueField || '').split(',').includes(field.id)
                          : widget.config.valueField === field.id
                        }
                        onChange={() => handleValueFieldChange(field.id)}
                        className="text-cyan-500"
                      />
                      {getFieldIcon(field.type)}
                      <div className="flex-1">
                        <span className="text-sm text-slate-200">{field.label}</span>
                        <div className="text-xs text-slate-400">
                          {field.unit} • {field.description}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Legacy fields for other data sources */}
        {dataSource !== 'database_values' && (
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              {displayMode === 'single' ? 'Value Field' : 'Value Fields'}
            </label>
            
            <div className="space-y-2">
              {availableFields.map((field) => (
                <label key={field.id} className="flex items-center gap-3 p-2 rounded border border-slate-800/50 hover:border-slate-600/50 cursor-pointer bg-slate-900/30">
                  <input
                    type={displayMode === 'multiple' ? 'checkbox' : 'radio'}
                    name="valueField"
                    checked={displayMode === 'multiple' 
                      ? (widget.config.valueField || '').split(',').includes(field.id)
                      : widget.config.valueField === field.id
                    }
                    onChange={() => handleValueFieldChange(field.id)}
                    className="text-cyan-500"
                  />
                  {getFieldIcon(field.type)}
                  <div className="flex-1">
                    <span className="text-sm text-slate-200">{field.label}</span>
                    <div className="text-xs text-slate-400">({field.type})</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* XY Chart Mode Fields */}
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
    </div>
  )
}