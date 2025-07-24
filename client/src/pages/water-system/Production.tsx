import React from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { CheckCircle, Clock, AlertTriangle, TrendingUp, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Mock production batch data
const batches = [
  {
    id: 'BCT-001',
    recipe: 'RCP-001',
    batchNo: 'BAT1689',
    feedType: 'Broiler Starter',
    formula: 'F10001',
    targetQty: 2500,
    actualQty: 2485,
    productRange: '95%',
    qualityCheck: 'Passed',
    status: 'Completed',
    createdAt: '2025-01-24T08:30:00Z'
  },
  {
    id: 'BCT-002', 
    recipe: 'RCP-002',
    batchNo: 'BAT1690',
    feedType: 'Layer Feed',
    formula: 'F10002',
    targetQty: 3000,
    actualQty: 2950,
    productRange: '98%',
    qualityCheck: 'Passed',
    status: 'In Progress',
    createdAt: '2025-01-24T09:15:00Z'
  },
  {
    id: 'BCT-003',
    recipe: 'RCP-003', 
    batchNo: 'BAT1691',
    feedType: 'Cattle Feed',
    formula: 'F10003',
    targetQty: 4000,
    actualQty: 3850,
    productRange: '96%',
    qualityCheck: 'Warning',
    status: 'Quality Check',
    createdAt: '2025-01-24T10:00:00Z'
  },
  {
    id: 'BCT-004',
    recipe: 'RCP-004',
    batchNo: 'BAT1692', 
    feedType: 'Fish Feed',
    formula: 'F10004',
    targetQty: 1500,
    actualQty: 1480,
    productRange: '99%',
    qualityCheck: 'Passed',
    status: 'Ready',
    createdAt: '2025-01-24T11:20:00Z'
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completed':
      return 'text-green-400 bg-green-500/10 border-green-500/20'
    case 'In Progress':
      return 'text-blue-400 bg-blue-500/10 border-blue-500/20'
    case 'Quality Check':
      return 'text-orange-400 bg-orange-500/10 border-orange-500/20'
    case 'Ready':
      return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
    default:
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Completed':
      return <CheckCircle className="h-4 w-4" />
    case 'In Progress':
      return <Clock className="h-4 w-4" />
    case 'Quality Check':
      return <AlertTriangle className="h-4 w-4" />
    case 'Ready':
      return <TrendingUp className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

const getQualityColor = (check: string) => {
  switch (check) {
    case 'Passed':
      return 'text-green-400'
    case 'Warning':
      return 'text-orange-400'
    case 'Failed':
      return 'text-red-400'
    default:
      return 'text-slate-400'
  }
}

export function Production() {
  return (
    <WaterSystemLayout 
      title="Production Management" 
      subtitle="Production monitoring, batch tracking, and method tracking"
    >
      <div className="space-y-6">
        
        {/* Today's Production Output */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white mb-4">Today's Production Output</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <KPICard
              title="TOTAL OUTPUT"
              value="50.5"
              unit="MT"
              trend={12}
              icon="gauge"
              color="blue"
              chartType="line"
            />
            
            <KPICard
              title="EFFICIENCY"
              value="42.8"
              unit="%"
              trend={8}
              icon="activity"
              color="green"
              chartType="circle"
            />
            
            <KPICard
              title="QUALITY RATE"
              value="94.7"
              unit="%"
              trend={-2}
              icon="water"
              color="cyan"
              chartType="gauge"
            />
          </div>
        </div>

        {/* Batch Recipe Management */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg backdrop-blur-sm">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-700/30">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Batch Recipe Management</h3>
              <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                New Batch
              </Button>
            </div>
          </div>
          
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/30">
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Recipe ID</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Batch No</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Feed Type</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Formula</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Target Qty</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Actual Qty</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Product Range</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Quality Check</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((batch) => (
                  <tr key={batch.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-white">{batch.recipe}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-cyan-400">{batch.batchNo}</div>
                    </td>
                    <td className="p-4 text-slate-300">{batch.feedType}</td>
                    <td className="p-4 text-slate-300">{batch.formula}</td>
                    <td className="p-4">
                      <div className="font-medium text-white">{batch.targetQty.toLocaleString()}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-white">{batch.actualQty.toLocaleString()}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-cyan-400">{batch.productRange}</div>
                    </td>
                    <td className="p-4">
                      <div className={`font-medium ${getQualityColor(batch.qualityCheck)}`}>
                        {batch.qualityCheck}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(batch.status)}`}>
                        {getStatusIcon(batch.status)}
                        <span className="ml-1">{batch.status}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" className="text-cyan-400 hover:bg-cyan-400/10">
                          View
                        </Button>
                        <Button variant="ghost" size="sm" className="text-slate-400 hover:bg-slate-700/50">
                          Edit
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}