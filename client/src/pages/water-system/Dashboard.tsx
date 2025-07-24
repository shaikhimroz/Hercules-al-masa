import React, { useState, useEffect } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { ChartComponent } from '../../components/water-system/ChartComponent'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove, SortableContext, rectSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Mock data for charts
const productionTrendData = {
  labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
  datasets: [
    {
      label: 'Production Output',
      data: [45, 52, 48, 61, 58, 55],
      borderColor: '#0891b2',
      backgroundColor: 'rgba(8, 145, 178, 0.1)',
      fill: true,
      tension: 0.4
    }
  ]
}

const weeklyOutputData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Weekly Output',
      data: [1200, 1450, 1100, 1350, 1600, 1200, 900],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(20, 184, 166, 0.8)',
        'rgba(156, 163, 175, 0.8)'
      ],
      borderColor: [
        'rgb(34, 197, 94)',
        'rgb(59, 130, 246)',
        'rgb(168, 85, 247)',
        'rgb(245, 158, 11)',
        'rgb(239, 68, 68)',
        'rgb(20, 184, 166)',
        'rgb(156, 163, 175)'
      ],
      borderWidth: 1
    }
  ]
}

const energyConsumptionData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Energy Consumption',
      data: [320, 380, 290, 420, 360, 310, 250],
      borderColor: '#8b5cf6',
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      fill: true,
      tension: 0.4
    }
  ]
}

const productionDistributionData = {
  labels: ['Product A', 'Product B', 'Product C', 'Product D'],
  datasets: [
    {
      data: [35, 25, 25, 15],
      backgroundColor: [
        'rgba(8, 145, 178, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ],
      borderColor: [
        'rgb(8, 145, 178)',
        'rgb(34, 197, 94)',
        'rgb(245, 158, 11)',
        'rgb(239, 68, 68)'
      ],
      borderWidth: 2
    }
  ]
}

const orderStatusData = {
  labels: ['Completed', 'In Progress', 'Pending', 'Cancelled'],
  datasets: [
    {
      data: [45, 30, 20, 5],
      backgroundColor: [
        'rgba(34, 197, 94, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ],
      borderColor: [
        'rgb(34, 197, 94)',
        'rgb(59, 130, 246)',
        'rgb(245, 158, 11)',
        'rgb(239, 68, 68)'
      ],
      borderWidth: 2
    }
  ]
}

// Sortable Chart Component
function SortableChart({ id, children }: { id: string; children: React.ReactNode }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.8 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} className="relative group">
      <div
        {...attributes}
        {...listeners}
        className="absolute top-2 right-2 z-10 p-1.5 drag-handle rounded cursor-grab 
                   opacity-0 group-hover:opacity-100 transition-all duration-300
                   hover:scale-110 active:cursor-grabbing active:scale-95"
        title="Drag to reorder"
      >
        <GripVertical className="h-4 w-4 text-cyan-400" />
      </div>
      {children}
    </div>
  )
}

export function Dashboard() {
  // Define chart items with their data
  const [chartItems, setChartItems] = useState([
    {
      id: 'production-summary',
      type: 'line',
      title: 'Production Summary',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Production',
          data: [65, 78, 85, 72, 88, 92],
          borderColor: 'rgba(8, 145, 178, 0.8)',
          backgroundColor: 'rgba(8, 145, 178, 0.1)',
          tension: 0.4,
          borderWidth: 2
        }]
      }
    },
    {
      id: 'weekly-output',
      type: 'bar',
      title: 'Weekly Output',
      data: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        datasets: [{
          label: 'Output',
          data: [45, 52, 48, 61],
          backgroundColor: 'rgba(8, 145, 178, 0.6)',
          borderColor: 'rgba(8, 145, 178, 1)',
          borderWidth: 1
        }]
      }
    },
    {
      id: 'energy-consumption',
      type: 'line',
      title: 'Energy Consumption',
      data: {
        labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
        datasets: [{
          label: 'Energy (kWh)',
          data: [120, 98, 145, 167, 189, 156],
          borderColor: 'rgba(245, 158, 11, 0.8)',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          tension: 0.4,
          borderWidth: 2
        }]
      }
    },
    {
      id: 'product-distribution',
      type: 'doughnut',
      title: 'Product Distribution',
      data: {
        labels: ['Type A', 'Type B', 'Type C', 'Type D'],
        datasets: [{
          data: [35, 25, 25, 15],
          backgroundColor: [
            'rgba(8, 145, 178, 0.8)',
            'rgba(34, 197, 94, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(239, 68, 68, 0.8)'
          ],
          borderColor: [
            'rgb(8, 145, 178)',
            'rgb(34, 197, 94)',
            'rgb(245, 158, 11)',
            'rgb(239, 68, 68)'
          ],
          borderWidth: 2
        }]
      }
    },
    {
      id: 'order-status',
      type: 'doughnut',
      title: 'Order Status',
      data: {
        labels: ['Completed', 'In Progress', 'Pending', 'Cancelled'],
        datasets: [{
          data: [45, 30, 20, 5],
          backgroundColor: [
            'rgba(34, 197, 94, 0.8)',
            'rgba(59, 130, 246, 0.8)',
            'rgba(245, 158, 11, 0.8)',
            'rgba(239, 68, 68, 0.8)'
          ],
          borderColor: [
            'rgb(34, 197, 94)',
            'rgb(59, 130, 246)',
            'rgb(245, 158, 11)',
            'rgb(239, 68, 68)'
          ],
          borderWidth: 2
        }]
      }
    },
    {
      id: 'quality-trends',
      type: 'line',
      title: 'Quality Trends',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Quality Score',
          data: [95, 97, 93, 98, 96, 94, 99],
          borderColor: 'rgba(34, 197, 94, 0.8)',
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          tension: 0.4,
          borderWidth: 2
        }]
      }
    }
  ])

  // Load saved layout on component mount
  useEffect(() => {
    const savedLayout = localStorage.getItem('fakieh-dashboard-charts')
    if (savedLayout) {
      try {
        setChartItems(JSON.parse(savedLayout))
      } catch (error) {
        console.error('Failed to load saved layout:', error)
      }
    }
  }, [])

  // Save layout when items change
  useEffect(() => {
    localStorage.setItem('fakieh-dashboard-charts', JSON.stringify(chartItems))
  }, [chartItems])

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor)
  )

  function handleDragEnd(event: any) {
    const { active, over } = event

    if (active.id !== over.id) {
      setChartItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id)
        const newIndex = items.findIndex((item) => item.id === over.id)

        return arrayMove(items, oldIndex, newIndex)
      })
    }
  }

  const resetLayout = () => {
    localStorage.removeItem('fakieh-dashboard-charts')
    window.location.reload()
  }

  return (
    <WaterSystemLayout 
      title="Fakieh Production Intelligence Dashboard" 
      subtitle="Real-time production monitoring, KPI tracking, and operational intelligence"
    >
      <div className="space-y-6 pb-8">

        {/* Dashboard Controls */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-3 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="px-2 py-1 rounded-full text-xs font-medium bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                Customizable Dashboard
              </div>
              <span className="text-xs text-slate-400">
                🎯 Hover over charts and drag using the grip handle • Layout auto-saves
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                onClick={resetLayout}
                size="sm"
                className="bg-slate-600 hover:bg-slate-700 text-white text-xs"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Reset Layout
              </Button>
            </div>
          </div>
        </div>
        
        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <KPICard
            title="TOTAL OUTPUT"
            value="45.2K"
            unit="m/day"
            trend={12}
            icon="water"
            color="blue"
            chartType="line"
          />
          <KPICard
            title="AVG EFFICIENCY"
            value="94%"
            subtitle="Target: 95%"
            trend={-3}
            icon="gauge"
            color="green"
            chartType="circle" 
          />
          <KPICard
            title="ENERGY USAGE"
            value="2.4"
            unit="kWh/m³"
            trend={8}
            icon="energy"
            color="orange"
            chartType="gauge"
          />
          <KPICard
            title="FACILITIES"
            value="8"
            subtitle="Online"
            trend={-5}
            icon="activity"
            color="green"
            chartType="bar"
          />
          <KPICard
            title="ALERTS"
            value="3"
            subtitle="Active"
            icon="activity"
            color="orange"
            chartType="circle"
          />
          <KPICard
            title="QUALITY SCORE"
            value="97"
            subtitle="Excellent"
            trend={15}
            icon="water"
            color="green"
            chartType="line"
          />
        </div>

        {/* Customizable Charts Grid */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={chartItems.map(item => item.id)} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {chartItems.map((chart) => (
                <SortableChart key={chart.id} id={chart.id}>
                  <div className="chart-container bg-slate-950/50 border border-slate-700/30 rounded-lg p-4 backdrop-blur-sm
                                  hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/20
                                  transition-all duration-300 group/chart cursor-pointer
                                  hover:bg-slate-900/60 hover:scale-[1.02]">
                    <ChartComponent
                      type={chart.type as 'line' | 'bar' | 'doughnut'}
                      data={chart.data}
                      title={chart.title}
                      height={240}
                    />
                    
                    {/* Subtle drag indicator */}
                    <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-30 transition-opacity duration-300">
                      <div className="flex space-x-0.5">
                        <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                        <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                        <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </SortableChart>
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {/* Quality Intelligence Indicators */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white mb-4">Quality Intelligence Indicators</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            {/* Raw Material */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Raw Material</span>
                <span className="text-xs text-green-400">97%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-500 to-green-400 h-2 rounded-full" 
                     style={{width: '97%'}}></div>
              </div>
            </div>
            
            {/* Pre Cleaning */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Pre Cleaning</span>
                <span className="text-xs text-blue-400">85%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full" 
                     style={{width: '85%'}}></div>
              </div>
            </div>
            
            {/* Method Product */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Method Product</span>
                <span className="text-xs text-green-400">92%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-500 to-green-400 h-2 rounded-full" 
                     style={{width: '92%'}}></div>
              </div>
            </div>
            
            {/* Packing */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Packing</span>
                <span className="text-xs text-red-400">74%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div className="bg-gradient-to-r from-red-500 to-red-400 h-2 rounded-full" 
                     style={{width: '74%'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}