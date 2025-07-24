import React from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { ChartComponent } from '../../components/water-system/ChartComponent'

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

export function Dashboard() {
  return (
    <WaterSystemLayout 
      title="Production Intelligence Dashboard" 
      subtitle="Real-time production monitoring, KPI tracking, and operational intelligence"
    >
      <div className="space-y-6">
        
        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <KPICard
            title="Water Used"
            value="134"
            unit="kL"
            trend={12}
            icon="water"
            color="blue"
          />
          <KPICard
            title="Pumps Active"
            value="15"
            unit="units"
            trend={-3}
            icon="pump"
            color="green"
          />
          <KPICard
            title="Flow Rate"
            value="12,400"
            unit="L/h"
            trend={8}
            icon="flow"
            color="cyan"
          />
          <KPICard
            title="Energy Used"
            value="92%"
            trend={-5}
            icon="energy"
            color="orange"
          />
          <KPICard
            title="Tank Levels"
            value="10:42 AM"
            subtitle="Last Updated"
            icon="gauge"
            color="purple"
          />
          <KPICard
            title="Active Lines"
            value="4"
            unit="lines"
            trend={15}
            icon="activity"
            color="green"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Production Summary */}
          <div className="lg:col-span-1">
            <ChartComponent
              type="line"
              data={productionTrendData}
              title="Production Summary"
              height={240}
            />
          </div>
          
          {/* Weekly Output */}
          <div className="lg:col-span-1">
            <ChartComponent
              type="bar"
              data={weeklyOutputData}
              title="Weekly Output"
              height={240}
            />
          </div>
          
          {/* Energy Consumption */}
          <div className="lg:col-span-1">
            <ChartComponent
              type="line"
              data={energyConsumptionData}
              title="Energy Consumption"
              height={240}
            />
          </div>
        </div>

        {/* Lower Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Product Distribution */}
          <div>
            <ChartComponent
              type="doughnut"
              data={productionDistributionData}
              title="Product Distribution"
              height={240}
            />
          </div>
          
          {/* Order Status */}
          <div>
            <ChartComponent
              type="doughnut"
              data={orderStatusData}  
              title="Order Status"
              height={240}
            />
          </div>
        </div>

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