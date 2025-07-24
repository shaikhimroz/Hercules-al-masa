import React, { useState, useCallback, useRef, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Save, Eye, EyeOff, Settings, Grid, Layers, Palette, Database, RotateCcw, Download, Upload } from 'lucide-react'
import { Responsive, WidthProvider } from 'react-grid-layout'
import { cn } from '@/lib/utils'
import { ProfessionalWidgetCanvas } from './ProfessionalWidgetCanvas'
import { AdvancedWidgetConfig } from './AdvancedWidgetConfig'
import { useToast } from '@/hooks/use-toast'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'

const ResponsiveGridLayout = WidthProvider(Responsive)

// Enhanced Widget Interface
interface Widget {
  id: string
  type: 'kpi' | 'chart' | 'gauge' | 'table' | 'network' | 'custom'
  title: string
  position: { x: number; y: number }
  size: { width: number; height: number }
  config: {
    dataSource?: 'Database' | 'OT'
    variableName?: string
    values?: Array<{
      id: string
      name: string
      unit: string
      color: string
      category: string
    }>
    chartType?: 'line' | 'bar' | 'pie' | 'donut' | 'area' | 'scatter'
    chartColor?: string
    displayMode?: 'single' | 'dual' | 'multiple'
    refreshInterval?: number
    thresholds?: Array<{ value: number; color: string; label: string }>
    styling?: {
      backgroundColor?: string
      borderColor?: string
      textColor?: string
    }
  }
  data?: any[]
  layout?: {
    i: string
    x: number
    y: number
    w: number
    h: number
  }
}

interface DashboardState {
  widgets: Widget[]
  selectedWidget: Widget | null
  isPreviewMode: boolean
  isDirty: boolean
  gridSize: number
  snapToGrid: boolean
  layouts: any
  useGridLayout: boolean
}

// Professional Toolbar Component
function EditorToolbar({ 
  state, 
  onSave, 
  onPreview, 
  onAddWidget, 
  onUndo, 
  onSettings,
  onSaveLocal,
  onExport,
  onImport
}: {
  state: DashboardState
  onSave: () => void
  onPreview: () => void
  onAddWidget: () => void
  onUndo: () => void
  onSettings: () => void
  onSaveLocal: () => void
  onExport: () => void
  onImport: (event: React.ChangeEvent<HTMLInputElement>) => void
}) {
  return (
    <div className="h-16 bg-slate-900/95 border-b border-slate-700/50 backdrop-blur-sm flex items-center justify-between px-6">
      {/* Left Section - Main Actions */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
            <Grid className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-lg font-semibold text-slate-200">Dashboard Editor</h1>
        </div>
        
        <div className="w-px h-6 bg-slate-600"></div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={onAddWidget}
            className="flex items-center space-x-2 px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Widget</span>
          </button>
          
          <button
            onClick={onUndo}
            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
            disabled={!state.isDirty}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          
          <button
            onClick={onSettings}
            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Center Section - Widget Count */}
      <div className="flex items-center space-x-4 text-sm text-slate-400">
        <div className="flex items-center space-x-2">
          <Layers className="w-4 h-4" />
          <span>{state.widgets.length} widgets</span>
        </div>
        {state.selectedWidget && (
          <div className="text-cyan-400">
            Selected: {state.selectedWidget.title}
          </div>
        )}
      </div>

      {/* Right Section - Save/Preview */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onSaveLocal}
          className="flex items-center space-x-2 px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
          title="Save to LocalStorage"
        >
          <Save className="w-4 h-4" />
          <span className="hidden md:inline">Save Local</span>
        </button>
        
        <button
          onClick={onExport}
          className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-colors"
          title="Export Configuration"
        >
          <Download className="w-4 h-4" />
        </button>
        
        <label className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer" title="Import Configuration">
          <Upload className="w-4 h-4" />
          <input
            type="file"
            accept=".json"
            onChange={onImport}
            className="hidden"
          />
        </label>
        
        <div className="w-px h-6 bg-slate-600/50"></div>
        
        <button
          onClick={onPreview}
          className={cn(
            "flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors",
            state.isPreviewMode
              ? "bg-amber-600 hover:bg-amber-700 text-white"
              : "bg-slate-700 hover:bg-slate-600 text-slate-200"
          )}
        >
          {state.isPreviewMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          <span>{state.isPreviewMode ? 'Exit Preview' : 'Preview'}</span>
        </button>
        
        <button
          onClick={onSave}
          disabled={!state.isDirty}
          className={cn(
            "flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors",
            state.isDirty
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-slate-600 text-slate-400 cursor-not-allowed"
          )}
        >
          <Save className="w-4 h-4" />
          <span>Save Dashboard</span>
        </button>
      </div>
    </div>
  )
}

// Professional Widget Library Panel
function WidgetLibraryPanel({ 
  isOpen, 
  onClose, 
  onAddWidget 
}: {
  isOpen: boolean
  onClose: () => void
  onAddWidget: (type: Widget['type']) => void
}) {
  const widgetTypes = [
    {
      type: 'kpi' as const,
      title: 'KPI Metric',
      description: 'Display key performance indicators with trend analysis',
      icon: <Database className="w-6 h-6 text-cyan-400" />,
      color: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30'
    },
    {
      type: 'gauge' as const,
      title: 'Gauge Display',
      description: 'Circular progress indicators with dual-value support',
      icon: <div className="w-6 h-6 border-2 border-green-400 rounded-full relative"><div className="absolute top-0.5 left-2 w-2 h-2 bg-green-400 rounded-full"></div></div>,
      color: 'from-green-500/20 to-emerald-500/20 border-green-500/30'
    },
    {
      type: 'chart' as const,
      title: 'Data Charts',
      description: 'Line, bar, pie, and area charts with multiple data series',
      icon: <div className="w-6 h-6 flex items-end justify-center space-x-0.5"><div className="w-1 h-3 bg-purple-400"></div><div className="w-1 h-4 bg-purple-400"></div><div className="w-1 h-2 bg-purple-400"></div><div className="w-1 h-5 bg-purple-400"></div></div>,
      color: 'from-purple-500/20 to-pink-500/20 border-purple-500/30'
    },
    {
      type: 'table' as const,
      title: 'Data Table',
      description: 'Structured data display with sorting and filtering',
      icon: <div className="w-6 h-6 grid grid-cols-2 gap-0.5"><div className="bg-orange-400 rounded-sm h-1"></div><div className="bg-orange-400 rounded-sm h-1"></div><div className="bg-orange-400/60 rounded-sm h-1"></div><div className="bg-orange-400/60 rounded-sm h-1"></div><div className="bg-orange-400/60 rounded-sm h-1"></div><div className="bg-orange-400/60 rounded-sm h-1"></div></div>,
      color: 'from-orange-500/20 to-red-500/20 border-orange-500/30'
    },
    {
      type: 'network' as const,
      title: 'Network Map',
      description: 'Interactive facility network visualization',
      icon: <div className="w-6 h-6 relative"><div className="absolute top-1 left-1 w-2 h-2 bg-teal-400 rounded-full"></div><div className="absolute top-3 right-1 w-2 h-2 bg-teal-400 rounded-full"></div><div className="absolute bottom-1 left-2 w-2 h-2 bg-teal-400 rounded-full"></div><div className="absolute top-2 left-1.5 w-3 h-0.5 bg-teal-400/60 rotate-45"></div><div className="absolute top-3.5 right-1.5 w-2 h-0.5 bg-teal-400/60 -rotate-45"></div></div>,
      color: 'from-teal-500/20 to-cyan-500/20 border-teal-500/30'
    },
    {
      type: 'custom' as const,
      title: 'Custom Widget',
      description: 'Build your own widget with custom HTML/CSS/JS',
      icon: <Palette className="w-6 h-6 text-slate-400" />,
      color: 'from-slate-500/20 to-gray-500/20 border-slate-500/30'
    }
  ]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-4xl max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-200">Widget Library</h2>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition-colors"
            >
              ×
            </button>
          </div>
          <p className="text-slate-400 mt-2">Choose a widget type to add to your dashboard</p>
        </div>
        
        <div className="p-6 grid grid-cols-2 gap-4 max-h-96 overflow-y-auto">
          {widgetTypes.map((widget) => (
            <button
              key={widget.type}
              onClick={() => {
                onAddWidget(widget.type)
                onClose()
              }}
              className={cn(
                "p-6 rounded-lg border bg-gradient-to-br text-left transition-all hover:scale-105 group",
                widget.color
              )}
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-3 bg-slate-800/50 rounded-lg group-hover:bg-slate-700/50 transition-colors">
                  {widget.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-200 mb-2">{widget.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{widget.description}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// Main Professional Dashboard Editor Component
export function ProfessionalDashboardEditor() {
  const queryClient = useQueryClient()
  const { toast } = useToast()
  const [state, setState] = useState<DashboardState>({
    widgets: [],
    selectedWidget: null,
    isPreviewMode: false,
    isDirty: false,
    gridSize: 20,
    snapToGrid: true,
    layouts: {},
    useGridLayout: true
  })
  const [showWidgetLibrary, setShowWidgetLibrary] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [configWidget, setConfigWidget] = useState<Widget | null>(null)

  // Load dashboard from localStorage on mount
  useEffect(() => {
    const savedConfig = localStorage.getItem('hercules-dashboard-config')
    if (savedConfig) {
      try {
        const config = JSON.parse(savedConfig)
        setState(prev => ({
          ...prev,
          widgets: config.widgets || [],
          layouts: config.layouts || {}
        }))
        toast({
          title: "Dashboard Loaded",
          description: `Configuration loaded from ${new Date(config.lastSaved).toLocaleDateString()}`
        })
      } catch (error) {
        console.error('Failed to load dashboard config:', error)
      }
    }
  }, [toast])

  // Fetch widgets
  const { data: widgets = [], isLoading } = useQuery({
    queryKey: ['/api/widgets'],
    select: (data: any[]) => data.map(widget => ({
      ...widget,
      position: widget.position || { x: 0, y: 0 },
      size: widget.size || { width: 300, height: 200 },
      config: {
        displayMode: 'single',
        refreshInterval: 30,
        values: [],
        ...widget.config
      }
    }))
  })

  // Save widgets mutation
  const saveWidgetsMutation = useMutation({
    mutationFn: async (widgets: Widget[]) => {
      const response = await fetch('/api/widgets/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ widgets })
      })
      if (!response.ok) throw new Error('Failed to save widgets')
      return response.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/widgets'] })
      setState(prev => ({ ...prev, isDirty: false }))
    }
  })

  // Update state when widgets are loaded
  React.useEffect(() => {
    if (widgets.length > 0 && state.widgets.length === 0) {
      setState(prev => ({ ...prev, widgets }))
    }
  }, [widgets, state.widgets.length])

  // Event Handlers
  const handleSave = useCallback(() => {
    saveWidgetsMutation.mutate(state.widgets)
  }, [state.widgets, saveWidgetsMutation])

  const handlePreview = useCallback(() => {
    setState(prev => ({ ...prev, isPreviewMode: !prev.isPreviewMode }))
  }, [])

  const handleAddWidget = useCallback(() => {
    setShowWidgetLibrary(true)
  }, [])

  const handleCreateWidget = useCallback((type: Widget['type']) => {
    const newWidget: Widget = {
      id: `widget_${Date.now()}`,
      type,
      title: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Widget`,
      position: { x: 100, y: 100 },
      size: { width: 300, height: 200 },
      config: {
        displayMode: 'single',
        refreshInterval: 30,
        values: []
      }
    }

    setState(prev => ({
      ...prev,
      widgets: [...prev.widgets, newWidget],
      selectedWidget: newWidget,
      isDirty: true
    }))
    
    // Automatically open configuration for new widgets
    setConfigWidget(newWidget)
  }, [])

  const handleUndo = useCallback(() => {
    setState(prev => ({ ...prev, widgets, isDirty: false }))
  }, [widgets])

  const handleSettings = useCallback(() => {
    setShowSettings(true)
  }, [])

  const handleWidgetSelect = useCallback((widget: Widget | null) => {
    setState(prev => ({ ...prev, selectedWidget: widget }))
  }, [])

  const handleWidgetMove = useCallback((id: string, position: { x: number; y: number }) => {
    setState(prev => ({
      ...prev,
      widgets: prev.widgets.map(w => w.id === id ? { ...w, position } : w),
      isDirty: true
    }))
  }, [])

  const handleWidgetResize = useCallback((id: string, size: { width: number; height: number }) => {
    setState(prev => ({
      ...prev,
      widgets: prev.widgets.map(w => w.id === id ? { ...w, size } : w),
      isDirty: true
    }))
  }, [])

  const handleWidgetDelete = useCallback((id: string) => {
    setState(prev => ({
      ...prev,
      widgets: prev.widgets.filter(w => w.id !== id),
      selectedWidget: prev.selectedWidget?.id === id ? null : prev.selectedWidget,
      isDirty: true
    }))
  }, [])

  const handleWidgetConfigure = useCallback((widget: Widget) => {
    setConfigWidget(widget)
  }, [])

  const handleWidgetSave = useCallback((updatedWidget: Widget) => {
    setState(prev => ({
      ...prev,
      widgets: prev.widgets.map(w => w.id === updatedWidget.id ? updatedWidget : w),
      isDirty: true
    }))
    setConfigWidget(null)
  }, [])

  // Save to localStorage
  const saveToLocalStorage = useCallback(() => {
    const config = {
      widgets: state.widgets,
      layouts: state.layouts,
      lastSaved: new Date().toISOString()
    }
    
    try {
      localStorage.setItem('hercules-dashboard-config', JSON.stringify(config))
      toast({
        title: "Dashboard Saved Locally",
        description: "Configuration saved to localStorage"
      })
    } catch (error) {
      console.error('Failed to save to localStorage:', error)
      toast({
        title: "Save Failed",
        description: "Could not save dashboard configuration",
        variant: "destructive"
      })
    }
  }, [state.widgets, state.layouts, toast])

  // Export dashboard configuration
  const exportConfig = useCallback(() => {
    const config = {
      widgets: state.widgets,
      layouts: state.layouts,
      lastSaved: new Date().toISOString()
    }
    
    const dataStr = JSON.stringify(config, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    
    const link = document.createElement('a')
    link.href = url
    link.download = `hercules-dashboard-${new Date().toISOString().split('T')[0]}.json`
    link.click()
    
    URL.revokeObjectURL(url)
    
    toast({
      title: "Configuration Exported",
      description: "Dashboard configuration downloaded successfully"
    })
  }, [state.widgets, state.layouts, toast])

  // Import dashboard configuration
  const importConfig = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const config = JSON.parse(e.target?.result as string)
        setState(prev => ({
          ...prev,
          widgets: config.widgets || [],
          layouts: config.layouts || {}
        }))
        
        toast({
          title: "Configuration Imported",
          description: "Dashboard configuration loaded successfully"
        })
      } catch (error) {
        console.error('Failed to import config:', error)
        toast({
          title: "Import Failed",
          description: "Invalid configuration file",
          variant: "destructive"
        })
      }
    }
    reader.readAsText(file)
    
    // Reset input
    event.target.value = ''
  }, [toast])

  // Grid Layout handlers
  const handleLayoutChange = useCallback((layout: any, allLayouts: any) => {
    setState(prev => ({ ...prev, layouts: allLayouts, isDirty: true }))
  }, [])

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-3 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-slate-400 text-lg">Loading Professional Dashboard Editor...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Professional Toolbar */}
      <EditorToolbar
        state={state}
        onSave={handleSave}
        onPreview={handlePreview}
        onAddWidget={handleAddWidget}
        onUndo={handleUndo}
        onSettings={handleSettings}
        onSaveLocal={saveToLocalStorage}
        onExport={exportConfig}
        onImport={importConfig}
      />

      {/* Main Editor Area */}
      <div className="flex-1 relative">
        {state.isPreviewMode ? (
          <div className="h-full bg-slate-950 p-6">
            <div className="text-center text-slate-400 py-20">
              <Eye className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-medium mb-2">Preview Mode</h3>
              <p>Dashboard preview will be implemented in the next phase</p>
            </div>
          </div>
        ) : (
          <ProfessionalWidgetCanvas
            widgets={state.widgets}
            selectedWidget={state.selectedWidget}
            onWidgetSelect={handleWidgetSelect}
            onWidgetMove={handleWidgetMove}
            onWidgetResize={handleWidgetResize}
            onWidgetDelete={handleWidgetDelete}
            onWidgetConfigure={handleWidgetConfigure}
            gridSize={state.gridSize}
            snapToGrid={state.snapToGrid}
          />
        )}
      </div>

      {/* Widget Library Modal */}
      <WidgetLibraryPanel
        isOpen={showWidgetLibrary}
        onClose={() => setShowWidgetLibrary(false)}
        onAddWidget={handleCreateWidget}
      />

      {/* Advanced Widget Configuration Modal */}
      <AdvancedWidgetConfig
        widget={configWidget}
        isOpen={!!configWidget}
        onClose={() => setConfigWidget(null)}
        onSave={handleWidgetSave}
      />
    </div>
  )
}