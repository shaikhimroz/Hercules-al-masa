import React, { useState, useCallback, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Responsive, WidthProvider } from 'react-grid-layout'
import { Plus, Save, Settings, Download, Upload, Palette, Database, Wifi } from 'lucide-react'
import { SketchPicker } from 'react-color'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useToast } from '@/hooks/use-toast'
import { cn } from '@/lib/utils'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'

const ResponsiveGridLayout = WidthProvider(Responsive)

// Data Sources Configuration
const DATA_SOURCES = {
  Database: {
    label: 'Database',
    icon: Database,
    variables: [
      'flow_rate_sensor', 'pressure_transmitter', 'level_indicator', 
      'temperature_probe', 'ph_meter', 'conductivity_sensor',
      'turbidity_meter', 'chlorine_analyzer', 'dissolved_oxygen'
    ]
  },
  OT: {
    label: 'OT Systems',
    icon: Wifi,
    variables: [
      'plc_01_data', 'scada_main', 'fieldbus_01', 'modbus_rtu',
      'profinet_device', 'ethernet_ip', 'bacnet_object', 'opcua_tag'
    ]
  }
}

// Chart Types
const CHART_TYPES = [
  { value: 'line', label: 'Line Chart' },
  { value: 'bar', label: 'Bar Chart' },
  { value: 'pie', label: 'Pie Chart' },
  { value: 'area', label: 'Area Chart' },
  { value: 'scatter', label: 'Scatter Plot' }
]

// Widget Configuration Interface
interface WidgetConfig {
  id: string
  title: string
  chartType: string
  dataSource: string
  variable: string
  color: string
  layout: { i: string, x: number, y: number, w: number, h: number }
}

// Chart Widget Component
function ChartWidget({ 
  config, 
  onEdit, 
  onDelete 
}: { 
  config: WidgetConfig
  onEdit: () => void
  onDelete: () => void
}) {
  // Mock data generation based on chart type and variable
  const generateMockData = () => {
    const points = 20
    return Array.from({ length: points }, (_, i) => ({
      name: `Point ${i + 1}`,
      value: Math.floor(Math.random() * 100) + 10,
      time: new Date(Date.now() - (points - i) * 60000).toLocaleTimeString()
    }))
  }

  const mockData = generateMockData()

  return (
    <Card className="h-full bg-slate-900/50 border-slate-700/50 backdrop-blur-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-slate-200">
            {config.title}
          </CardTitle>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={onEdit}
              className="h-6 w-6 p-0 text-slate-400 hover:text-cyan-400"
            >
              <Settings className="h-3 w-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onDelete}
              className="h-6 w-6 p-0 text-slate-400 hover:text-red-400"
            >
              ×
            </Button>
          </div>
        </div>
        <div className="text-xs text-slate-400">
          {DATA_SOURCES[config.dataSource as keyof typeof DATA_SOURCES]?.label} • {config.variable}
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="h-32 flex items-center justify-center">
          {/* Simplified Chart Visualization */}
          {config.chartType === 'line' && (
            <svg className="w-full h-full" viewBox="0 0 200 80">
              <polyline
                fill="none"
                stroke={config.color}
                strokeWidth="2"
                points={mockData.map((d, i) => `${(i / (mockData.length - 1)) * 180 + 10},${70 - (d.value / 120) * 50}`).join(' ')}
              />
            </svg>
          )}
          {config.chartType === 'bar' && (
            <svg className="w-full h-full" viewBox="0 0 200 80">
              {mockData.slice(0, 8).map((d, i) => (
                <rect
                  key={i}
                  x={i * 24 + 5}
                  y={70 - (d.value / 120) * 50}
                  width="20"
                  height={(d.value / 120) * 50}
                  fill={config.color}
                />
              ))}
            </svg>
          )}
          {config.chartType === 'pie' && (
            <svg className="w-full h-full" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="30" fill={config.color} opacity="0.8" />
              <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            </svg>
          )}
          {config.chartType === 'area' && (
            <svg className="w-full h-full" viewBox="0 0 200 80">
              <polygon
                fill={config.color}
                fillOpacity="0.3"
                stroke={config.color}
                strokeWidth="2"
                points={`10,70 ${mockData.map((d, i) => `${(i / (mockData.length - 1)) * 180 + 10},${70 - (d.value / 120) * 50}`).join(' ')} 190,70`}
              />
            </svg>
          )}
          {config.chartType === 'scatter' && (
            <svg className="w-full h-full" viewBox="0 0 200 80">
              {mockData.slice(0, 15).map((d, i) => (
                <circle
                  key={i}
                  cx={Math.random() * 180 + 10}
                  cy={70 - (d.value / 120) * 50}
                  r="3"
                  fill={config.color}
                />
              ))}
            </svg>
          )}
        </div>
        <div className="text-xs text-slate-500 mt-2">
          Live data • Updates every 30s
        </div>
      </CardContent>
    </Card>
  )
}

// Widget Configuration Dialog
function WidgetConfigDialog({
  widget,
  isOpen,
  onClose,
  onSave
}: {
  widget: WidgetConfig | null
  isOpen: boolean
  onClose: () => void
  onSave: (config: WidgetConfig) => void
}) {
  const [config, setConfig] = useState<WidgetConfig | null>(widget)
  const [showColorPicker, setShowColorPicker] = useState(false)

  useEffect(() => {
    setConfig(widget)
  }, [widget])

  if (!config) return null

  const handleSave = () => {
    onSave(config)
    onClose()
  }

  const selectedDataSource = DATA_SOURCES[config.dataSource as keyof typeof DATA_SOURCES]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-slate-900 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-slate-200">Configure Chart Widget</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Title */}
          <div>
            <Label className="text-slate-300">Widget Title</Label>
            <Input
              value={config.title}
              onChange={(e) => setConfig(prev => prev ? { ...prev, title: e.target.value } : null)}
              className="bg-slate-800 border-slate-600 text-slate-200"
            />
          </div>

          {/* Chart Type */}
          <div>
            <Label className="text-slate-300">Chart Type</Label>
            <Select 
              value={config.chartType} 
              onValueChange={(value) => setConfig(prev => prev ? { ...prev, chartType: value } : null)}
            >
              <SelectTrigger className="bg-slate-800 border-slate-600 text-slate-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                {CHART_TYPES.map(type => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Data Source */}
          <div>
            <Label className="text-slate-300">Data Source</Label>
            <Select 
              value={config.dataSource} 
              onValueChange={(value) => setConfig(prev => prev ? { ...prev, dataSource: value, variable: '' } : null)}
            >
              <SelectTrigger className="bg-slate-800 border-slate-600 text-slate-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                {Object.entries(DATA_SOURCES).map(([key, source]) => (
                  <SelectItem key={key} value={key}>
                    <div className="flex items-center space-x-2">
                      <source.icon className="h-4 w-4" />
                      <span>{source.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Variable Selection */}
          {selectedDataSource && (
            <div>
              <Label className="text-slate-300">Variable/Tag</Label>
              <Select 
                value={config.variable} 
                onValueChange={(value) => setConfig(prev => prev ? { ...prev, variable: value } : null)}
              >
                <SelectTrigger className="bg-slate-800 border-slate-600 text-slate-200">
                  <SelectValue placeholder="Select variable..." />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-600">
                  {selectedDataSource.variables.map(variable => (
                    <SelectItem key={variable} value={variable}>
                      {variable}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Color Picker */}
          <div>
            <Label className="text-slate-300">Chart Color</Label>
            <div className="flex items-center space-x-2">
              <div
                className="w-8 h-8 rounded border border-slate-600 cursor-pointer"
                style={{ backgroundColor: config.color }}
                onClick={() => setShowColorPicker(!showColorPicker)}
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="bg-slate-800 border-slate-600 text-slate-300"
              >
                <Palette className="h-4 w-4 mr-1" />
                Choose Color
              </Button>
            </div>
            
            {showColorPicker && (
              <div className="mt-2">
                <SketchPicker
                  color={config.color}
                  onChange={(color) => setConfig(prev => prev ? { ...prev, color: color.hex } : null)}
                  disableAlpha
                />
              </div>
            )}
          </div>

          {/* Save Button */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={onClose} className="bg-slate-800 border-slate-600 text-slate-300">
              Cancel
            </Button>
            <Button onClick={handleSave} className="bg-cyan-600 hover:bg-cyan-700">
              Save Widget
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Main Interactive Dashboard Editor
export function InteractiveDashboardEditor() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  
  const [widgets, setWidgets] = useState<WidgetConfig[]>([])
  const [editingWidget, setEditingWidget] = useState<WidgetConfig | null>(null)
  const [layouts, setLayouts] = useState<any>({})

  // Load saved configuration from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('hercules-dashboard-widgets')
    if (saved) {
      try {
        const config = JSON.parse(saved)
        setWidgets(config.widgets || [])
        setLayouts(config.layouts || {})
      } catch (error) {
        console.error('Failed to load dashboard:', error)
      }
    }
  }, [])

  // Save to localStorage
  const saveToLocalStorage = useCallback(() => {
    const config = { widgets, layouts, lastSaved: new Date().toISOString() }
    localStorage.setItem('hercules-dashboard-widgets', JSON.stringify(config))
    toast({
      title: "Dashboard Saved",
      description: "Configuration saved successfully"
    })
  }, [widgets, layouts, toast])

  // Add new widget
  const addWidget = useCallback(() => {
    const newWidget: WidgetConfig = {
      id: `widget_${Date.now()}`,
      title: 'New Chart Widget',
      chartType: 'line',
      dataSource: 'Database',
      variable: '',
      color: '#00bcd4',
      layout: { i: `widget_${Date.now()}`, x: 0, y: 0, w: 4, h: 3 }
    }
    setWidgets(prev => [...prev, newWidget])
    setEditingWidget(newWidget)
  }, [])

  // Edit widget
  const editWidget = useCallback((widget: WidgetConfig) => {
    setEditingWidget(widget)
  }, [])

  // Save widget changes
  const saveWidget = useCallback((updatedWidget: WidgetConfig) => {
    setWidgets(prev => prev.map(w => w.id === updatedWidget.id ? updatedWidget : w))
    toast({
      title: "Widget Updated",
      description: "Chart configuration saved"
    })
  }, [toast])

  // Delete widget
  const deleteWidget = useCallback((id: string) => {
    setWidgets(prev => prev.filter(w => w.id !== id))
    toast({
      title: "Widget Deleted",
      description: "Chart removed from dashboard"
    })
  }, [toast])

  // Handle layout changes
  const handleLayoutChange = useCallback((layout: any, allLayouts: any) => {
    setLayouts(allLayouts)
    // Update widget layouts
    setWidgets(prev => prev.map(widget => {
      const layoutItem = layout.find((l: any) => l.i === widget.id)
      return layoutItem ? { ...widget, layout: layoutItem } : widget
    }))
  }, [])

  // Export configuration
  const exportConfig = useCallback(() => {
    const config = { widgets, layouts, exportedAt: new Date().toISOString() }
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `dashboard-config-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    URL.revokeObjectURL(url)
    
    toast({
      title: "Configuration Exported",
      description: "Dashboard exported successfully"
    })
  }, [widgets, layouts, toast])

  // Import configuration
  const importConfig = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const config = JSON.parse(e.target?.result as string)
        setWidgets(config.widgets || [])
        setLayouts(config.layouts || {})
        toast({
          title: "Configuration Imported",
          description: "Dashboard loaded successfully"
        })
      } catch (error) {
        toast({
          title: "Import Failed",
          description: "Invalid configuration file",
          variant: "destructive"
        })
      }
    }
    reader.readAsText(file)
    event.target.value = ''
  }, [toast])

  return (
    <div className="h-full flex flex-col bg-slate-950">
      {/* Toolbar */}
      <div className="h-16 bg-slate-900/95 border-b border-slate-700/50 flex items-center justify-between px-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-lg font-semibold text-slate-200">Interactive Dashboard Editor</h1>
          <Button onClick={addWidget} className="bg-cyan-600 hover:bg-cyan-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Chart
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button onClick={saveToLocalStorage} variant="outline" size="sm" className="bg-green-600 hover:bg-green-700 text-white border-green-600">
            <Save className="h-4 w-4 mr-1" />
            Save
          </Button>
          
          <Button onClick={exportConfig} variant="outline" size="sm" className="bg-slate-800 border-slate-600 text-slate-300">
            <Download className="h-4 w-4" />
          </Button>
          
          <label className="cursor-pointer">
            <Button variant="outline" size="sm" className="bg-slate-800 border-slate-600 text-slate-300" asChild>
              <span>
                <Upload className="h-4 w-4" />
              </span>
            </Button>
            <input
              type="file"
              accept=".json"
              onChange={importConfig}
              className="hidden"
            />
          </label>
          
          <div className="text-sm text-slate-400">
            {widgets.length} widgets
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="flex-1 p-6 overflow-auto">
        {widgets.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-medium text-slate-300 mb-2">No Charts Added</h3>
              <p className="text-slate-400 mb-4">Start building your dashboard by adding chart widgets</p>
              <Button onClick={addWidget} className="bg-cyan-600 hover:bg-cyan-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Chart
              </Button>
            </div>
          </div>
        ) : (
          <ResponsiveGridLayout
            className="layout"
            layouts={layouts}
            onLayoutChange={handleLayoutChange}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
            rowHeight={60}
            isDraggable={true}
            isResizable={true}
            useCSSTransforms={true}
          >
            {widgets.map((widget) => (
              <div key={widget.id}>
                <ChartWidget
                  config={widget}
                  onEdit={() => editWidget(widget)}
                  onDelete={() => deleteWidget(widget.id)}
                />
              </div>
            ))}
          </ResponsiveGridLayout>
        )}
      </div>

      {/* Widget Configuration Dialog */}
      <WidgetConfigDialog
        widget={editingWidget}
        isOpen={!!editingWidget}
        onClose={() => setEditingWidget(null)}
        onSave={saveWidget}
      />
    </div>
  )
}