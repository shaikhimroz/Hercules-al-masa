import React, { useState, useCallback, useEffect } from 'react'
import { Responsive, WidthProvider } from 'react-grid-layout'
import { Plus, Save, Settings, Download, Upload, Trash2, RefreshCw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ChartWidget } from './ChartWidget'
import { SettingsPanel } from './SettingsPanel'
import { useToast } from '@/hooks/use-toast'
import 'react-grid-layout/css/styles.css'
import 'react-resizable/css/styles.css'

const ResponsiveGridLayout = WidthProvider(Responsive)

export interface ChartConfig {
  id: string
  title: string
  chartType: 'bar' | 'line' | 'pie' | 'area' | 'scatter'
  color: string
  dataSource: 'Database' | 'OT'
  variableName: string
  refreshInterval: number
}

export interface GridItem {
  i: string
  x: number
  y: number
  w: number
  h: number
  config: ChartConfig
}

interface DashboardConfig {
  items: GridItem[]
  layouts: any
  lastSaved: string
}

const DEFAULT_CHART_CONFIG: Omit<ChartConfig, 'id'> = {
  title: 'New Chart',
  chartType: 'line',
  color: '#00bcd4',
  dataSource: 'Database',
  variableName: 'temperature_sensor',
  refreshInterval: 5000
}

export function EnhancedDashboardEditor() {
  const { toast } = useToast()
  const [items, setItems] = useState<GridItem[]>([])
  const [layouts, setLayouts] = useState<any>({})
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [nextId, setNextId] = useState(1)

  // Load dashboard from localStorage on mount
  useEffect(() => {
    const savedConfig = localStorage.getItem('hercules-dashboard-config')
    if (savedConfig) {
      try {
        const config: DashboardConfig = JSON.parse(savedConfig)
        setItems(config.items)
        setLayouts(config.layouts)
        setNextId(Math.max(...config.items.map(item => parseInt(item.i)), 0) + 1)
        toast({
          title: "Dashboard Loaded",
          description: `Configuration loaded from ${new Date(config.lastSaved).toLocaleDateString()}`
        })
      } catch (error) {
        console.error('Failed to load dashboard config:', error)
        toast({
          title: "Load Failed",
          description: "Could not load saved dashboard configuration",
          variant: "destructive"
        })
      }
    }
  }, [toast])

  // Save dashboard to localStorage
  const saveDashboard = useCallback(() => {
    const config: DashboardConfig = {
      items,
      layouts,
      lastSaved: new Date().toISOString()
    }
    
    try {
      localStorage.setItem('hercules-dashboard-config', JSON.stringify(config))
      toast({
        title: "Dashboard Saved",
        description: "Configuration saved successfully"
      })
    } catch (error) {
      console.error('Failed to save dashboard config:', error)
      toast({
        title: "Save Failed",
        description: "Could not save dashboard configuration",
        variant: "destructive"
      })
    }
  }, [items, layouts, toast])

  // Add new chart widget
  const addWidget = useCallback(() => {
    const newItem: GridItem = {
      i: nextId.toString(),
      x: 0,
      y: 0,
      w: 4,
      h: 3,
      config: {
        ...DEFAULT_CHART_CONFIG,
        id: nextId.toString(),
        title: `Chart ${nextId}`
      }
    }

    setItems(prev => [...prev, newItem])
    setNextId(prev => prev + 1)
    setSelectedItem(newItem.i)
    setShowSettings(true)
  }, [nextId])

  // Remove widget
  const removeWidget = useCallback((id: string) => {
    setItems(prev => prev.filter(item => item.i !== id))
    if (selectedItem === id) {
      setSelectedItem(null)
      setShowSettings(false)
    }
  }, [selectedItem])

  // Update widget configuration
  const updateWidget = useCallback((id: string, config: ChartConfig) => {
    setItems(prev => prev.map(item => 
      item.i === id ? { ...item, config } : item
    ))
  }, [])

  // Handle layout change
  const onLayoutChange = useCallback((layout: any, allLayouts: any) => {
    setLayouts(allLayouts)
  }, [])

  // Open settings for specific widget
  const openSettings = useCallback((id: string) => {
    setSelectedItem(id)
    setShowSettings(true)
  }, [])

  // Export dashboard configuration
  const exportConfig = useCallback(() => {
    const config: DashboardConfig = {
      items,
      layouts,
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
  }, [items, layouts, toast])

  // Import dashboard configuration
  const importConfig = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const config: DashboardConfig = JSON.parse(e.target?.result as string)
        setItems(config.items)
        setLayouts(config.layouts)
        setNextId(Math.max(...config.items.map(item => parseInt(item.i)), 0) + 1)
        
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

  const selectedItemConfig = selectedItem ? items.find(item => item.i === selectedItem)?.config || null : null

  return (
    <div className="h-full flex flex-col bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Enhanced Toolbar */}
      <div className="h-16 bg-slate-900/95 border-b border-cyan-500/20 backdrop-blur-sm flex items-center justify-between px-6">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
              <Settings className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-200">Enhanced Dashboard Editor</h1>
              <p className="text-xs text-slate-400">{items.length} widgets configured</p>
            </div>
          </div>
          
          <div className="w-px h-8 bg-slate-600/50"></div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={addWidget}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              <Plus className="w-4 h-4" />
              <span>Add Chart</span>
            </button>
            
            <button
              onClick={saveDashboard}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save</span>
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={exportConfig}
            className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-colors"
            title="Export Configuration"
          >
            <Download className="w-5 h-5" />
          </button>
          
          <label className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50 rounded-lg transition-colors cursor-pointer" title="Import Configuration">
            <Upload className="w-5 h-5" />
            <input
              type="file"
              accept=".json"
              onChange={importConfig}
              className="hidden"
            />
          </label>
          
          <div className="w-px h-6 bg-slate-600/50"></div>
          
          <div className="text-xs text-slate-400">
            Auto-saved to localStorage
          </div>
        </div>
      </div>

      {/* Main Grid Area */}
      <div className="flex-1 p-6 overflow-auto">
        {items.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-slate-500" />
              </div>
              <h3 className="text-xl font-medium text-slate-300 mb-2">Start Building Your Dashboard</h3>
              <p className="text-slate-500 mb-6">Add your first chart widget to begin creating an interactive dashboard</p>
              <button
                onClick={addWidget}
                className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white rounded-lg transition-all duration-200 transform hover:scale-105"
              >
                Add Your First Chart
              </button>
            </div>
          </div>
        ) : (
          <ResponsiveGridLayout
            className="layout"
            layouts={layouts}
            onLayoutChange={onLayoutChange}
            breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
            cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
            rowHeight={60}
            isDraggable={true}
            isResizable={true}
            margin={[16, 16]}
            containerPadding={[0, 0]}
            useCSSTransforms={true}
          >
            {items.map((item) => (
              <div key={item.i} className="relative group">
                <ChartWidget
                  config={item.config}
                  onEdit={() => openSettings(item.i)}
                  onDelete={() => removeWidget(item.i)}
                  isSelected={selectedItem === item.i}
                />
              </div>
            ))}
          </ResponsiveGridLayout>
        )}
      </div>

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={showSettings}
        onClose={() => {
          setShowSettings(false)
          setSelectedItem(null)
        }}
        config={selectedItemConfig}
        onSave={(config: ChartConfig) => {
          if (selectedItem) {
            updateWidget(selectedItem, config)
          }
        }}
      />
    </div>
  )
}