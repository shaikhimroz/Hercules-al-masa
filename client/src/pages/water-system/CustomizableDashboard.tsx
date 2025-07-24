import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { InteractiveDashboardEditor } from '../../components/dashboard/InteractiveDashboardEditor'
import { KPICard } from '../../components/water-system/KPICard'
import { ChartComponent } from '../../components/water-system/ChartComponent'
import { LayoutDashboard, Settings, Save, Download, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'

const initialWidgets = [
  {
    id: 'kpi-1',
    type: 'kpi-card',
    title: 'TOTAL OUTPUT',
    value: '45.2K',
    unit: 'm³/day',
    chartType: 'line',
    color: 'blue',
    icon: 'water'
  },
  {
    id: 'kpi-2', 
    type: 'kpi-card',
    title: 'EFFICIENCY',
    value: '94%',
    subtitle: 'Target: 95%',
    chartType: 'circle',
    color: 'green',
    icon: 'gauge'
  },
  {
    id: 'chart-1',
    type: 'chart',
    title: 'Production Trends',
    chartType: 'line'
  },
  {
    id: 'chart-2',
    type: 'chart', 
    title: 'Energy Usage',
    chartType: 'bar'
  }
]

export function CustomizableDashboard() {
  const [editMode, setEditMode] = useState(false)
  const [widgets, setWidgets] = useState(initialWidgets)

  const toggleEditMode = () => {
    setEditMode(!editMode)
  }

  const handleSaveLayout = () => {
    // Save layout to localStorage or backend
    localStorage.setItem('fakieh-dashboard-layout', JSON.stringify(widgets))
    setEditMode(false)
  }

  const generateSampleData = (type: string) => {
    switch (type) {
      case 'line':
        return {
          labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
          datasets: [{
            data: [65, 78, 85, 72, 88, 92],
            borderColor: 'rgba(8, 145, 178, 0.8)',
            backgroundColor: 'rgba(8, 145, 178, 0.1)',
            tension: 0.4
          }]
        }
      case 'bar':
        return {
          labels: ['Pumps', 'Filters', 'Sensors', 'Valves'],
          datasets: [{
            data: [12, 8, 15, 6],
            backgroundColor: 'rgba(8, 145, 178, 0.6)',
            borderColor: 'rgba(8, 145, 178, 1)'
          }]
        }
      default:
        return { labels: [], datasets: [] }
    }
  }

  return (
    <WaterSystemLayout
      title="Customizable Dashboard"
      subtitle="Drag-and-drop dashboard builder with real-time widget configuration"
    >
      <div className="space-y-6">

        {/* Dashboard Controls */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <LayoutDashboard className="h-5 w-5 text-cyan-400" />
                <span className="text-white font-semibold">Dashboard Builder</span>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                editMode 
                  ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' 
                  : 'bg-green-500/20 text-green-400 border border-green-500/30'
              }`}>
                {editMode ? 'Edit Mode' : 'View Mode'}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-cyan-400"
              >
                <Upload className="h-4 w-4 mr-2" />
                Import
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-cyan-400"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              {editMode && (
                <Button
                  onClick={handleSaveLayout}
                  size="sm"
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Layout
                </Button>
              )}
              <Button
                onClick={toggleEditMode}
                size="sm"
                className={editMode 
                  ? "bg-orange-600 hover:bg-orange-700 text-white" 
                  : "bg-cyan-600 hover:bg-cyan-700 text-white"
                }
              >
                <Settings className="h-4 w-4 mr-2" />
                {editMode ? 'Exit Edit' : 'Edit Layout'}
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        {editMode ? (
          /* Edit Mode - Full Dashboard Editor */
          <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg backdrop-blur-sm overflow-hidden">
            <InteractiveDashboardEditor />
          </div>
        ) : (
          /* View Mode - Static Layout */
          <div className="space-y-6">
            
            {/* KPI Cards Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              <KPICard
                title="TOTAL OUTPUT"
                value="45.2K"
                unit="m³/day"
                trend={12}
                icon="water"
                color="blue"
                chartType="line"
              />
              <KPICard
                title="EFFICIENCY"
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

            {/* Charts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-4 backdrop-blur-sm">
                <h3 className="text-lg font-semibold text-white mb-4">Production Trends</h3>
                <ChartComponent
                  type="line"
                  data={generateSampleData('line')}
                  title="Production Trends"
                  height={200}
                />
              </div>

              <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-4 backdrop-blur-sm">
                <h3 className="text-lg font-semibold text-white mb-4">Equipment Status</h3>
                <ChartComponent
                  type="bar"
                  data={generateSampleData('bar')}
                  title="Equipment Status"
                  height={200}
                />
              </div>

              <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-4 backdrop-blur-sm">
                <h3 className="text-lg font-semibold text-white mb-4">System Health</h3>
                <ChartComponent
                  type="doughnut"
                  data={{
                    labels: ['Operational', 'Warning', 'Critical'],
                    datasets: [{
                      data: [85, 12, 3],
                      backgroundColor: ['rgba(34, 197, 94, 0.6)', 'rgba(251, 146, 60, 0.6)', 'rgba(239, 68, 68, 0.6)'],
                      borderColor: ['rgba(34, 197, 94, 1)', 'rgba(251, 146, 60, 1)', 'rgba(239, 68, 68, 1)']
                    }]
                  }}
                  title="System Health"
                  height={200}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </WaterSystemLayout>
  )
}