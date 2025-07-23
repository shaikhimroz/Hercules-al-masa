import React from 'react'
import { X, Target, BarChart3, Gauge, Monitor, Table, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WidgetLibraryProps {
  onAddWidget: (type: 'kpi' | 'chart' | 'gauge' | 'network' | 'table' | 'custom') => void
  onClose: () => void
}

const WIDGET_TYPES = [
  {
    id: 'kpi' as const,
    name: 'KPI Widget',
    description: 'Display key performance indicators with trends',
    icon: <Target size={24} />,
    category: 'Metrics',
    features: ['Single value', 'Multiple values', 'Trend indicators', 'Color coding']
  },
  {
    id: 'chart' as const,
    name: 'Chart Widget',
    description: 'Visualize data with various chart types',
    icon: <BarChart3 size={24} />,
    category: 'Visualization',
    features: ['Line charts', 'Bar charts', 'Area charts', 'Pie charts', 'Scatter plots']
  },
  {
    id: 'gauge' as const,
    name: 'Gauge Widget',
    description: 'Circular gauges for real-time monitoring',
    icon: <Gauge size={24} />,
    category: 'Monitoring',
    features: ['Circular display', 'Threshold zones', 'Animated values', 'Custom ranges']
  },
  {
    id: 'network' as const,
    name: 'Network Widget',
    description: 'Network topology and connection status',
    icon: <Monitor size={24} />,
    category: 'Infrastructure',
    features: ['Node visualization', 'Connection status', 'Interactive topology', 'Real-time updates']
  },
  {
    id: 'table' as const,
    name: 'Data Table',
    description: 'Structured data display with sorting and filtering',
    icon: <Table size={24} />,
    category: 'Data',
    features: ['Sortable columns', 'Filtering', 'Pagination', 'Export options']
  },
  {
    id: 'custom' as const,
    name: 'Custom Widget',
    description: 'Build your own widget with custom components',
    icon: <Zap size={24} />,
    category: 'Advanced',
    features: ['Flexible layout', 'Custom styling', 'Advanced interactions', 'API integration']
  }
]

export function WidgetLibrary({ onAddWidget, onClose }: WidgetLibraryProps) {
  const categories = [...new Set(WIDGET_TYPES.map(w => w.category))]

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-lg border border-slate-700 max-w-4xl w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-700/50">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-cyan-400">Widget Library</h2>
              <p className="text-slate-400 text-sm mt-1">Choose a widget type to add to your dashboard</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-700/50 text-slate-400 hover:text-slate-200"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Widget Grid */}
        <div className="p-6 overflow-auto max-h-[60vh]">
          {categories.map((category) => (
            <div key={category} className="mb-8">
              <h3 className="text-lg font-semibold text-slate-300 mb-4">{category}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {WIDGET_TYPES.filter(w => w.category === category).map((widget) => (
                  <button
                    key={widget.id}
                    onClick={() => {
                      onAddWidget(widget.id)
                      onClose()
                    }}
                    className="p-4 bg-slate-800/50 border border-slate-700/50 rounded-lg hover:border-cyan-500/50 hover:bg-slate-700/50 transition-all duration-200 text-left group"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-cyan-400 group-hover:text-cyan-300 transition-colors">
                        {widget.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">
                          {widget.name}
                        </h4>
                        <p className="text-sm text-slate-400 mt-1">
                          {widget.description}
                        </p>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-1">
                      {widget.features.slice(0, 3).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-xs text-slate-500">
                          <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                          {feature}
                        </div>
                      ))}
                      {widget.features.length > 3 && (
                        <div className="text-xs text-slate-500 pl-3">
                          +{widget.features.length - 3} more features
                        </div>
                      )}
                    </div>

                    {/* Add Button Overlay */}
                    <div className="mt-3 pt-3 border-t border-slate-700/50 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="text-cyan-400 text-sm font-medium">
                        Click to add widget →
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-700/50 bg-slate-900/50">
          <div className="text-xs text-slate-500">
            Tip: After adding a widget, use the configuration panel to customize its data source and display options.
          </div>
        </div>
      </div>
    </div>
  )
}