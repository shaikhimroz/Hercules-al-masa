import React, { useState, useEffect } from 'react'
import { DashboardEditor } from '@/components/dashboard/DashboardEditor'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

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

export function DashboardEditorPage() {
  const [isEditMode, setIsEditMode] = useState(false)
  const queryClient = useQueryClient()

  // Fetch existing widgets
  const { data: widgets = [], isLoading } = useQuery({
    queryKey: ['/api/widgets'],
    select: (data: any[]) => data.map(widget => ({
      ...widget,
      position: widget.position || { x: 0, y: 0 },
      size: widget.size || { width: 300, height: 200 },
      config: {
        displayMode: 'single',
        refreshInterval: 30000,
        thresholds: [],
        ...widget.config
      }
    }))
  })

  // Save dashboard mutation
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
    }
  })

  const handleSave = (updatedWidgets: Widget[]) => {
    saveWidgetsMutation.mutate(updatedWidgets)
    setIsEditMode(false)
  }

  const handlePreview = () => {
    setIsEditMode(false)
  }

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-slate-400">Loading dashboard...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full">
      <DashboardEditor
        widgets={widgets}
        onSave={handleSave}
        onPreview={handlePreview}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode(!isEditMode)}
      />
    </div>
  )
}