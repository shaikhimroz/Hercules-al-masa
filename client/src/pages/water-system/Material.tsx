import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { Search, Filter, Plus, AlertTriangle, CheckCircle, XCircle, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

// Mock material data
const materials = [
  {
    id: 'MAT-001',
    name: 'Mixed Acid',
    code: 'MAT-001',
    type: 'Raw Material',
    stock: 15000,
    unit: 'KG',
    cost: 5.5,
    reorderLevel: 10000,
    status: 'In Stock',
    supplier: 'Chemical Corp',
    lastUpdated: '2025-01-24T10:30:00Z'
  },
  {
    id: 'MAT-002',
    name: 'Corn Meal',
    code: 'CNO-001',
    type: 'Raw Material',
    stock: 8500,
    unit: 'KG',
    cost: 1.25,
    reorderLevel: 5000,
    status: 'Low Stock',
    supplier: 'Farm Supply Co',
    lastUpdated: '2025-01-24T09:15:00Z'
  },
  {
    id: 'MAT-003',
    name: 'Sodium Acid',
    code: 'SCA-002',
    type: 'Treated Material',
    stock: 2300,
    unit: 'L',
    cost: 12.8,
    reorderLevel: 3000,
    status: 'Critical',
    supplier: 'Industrial Chemicals Ltd',
    lastUpdated: '2025-01-24T08:45:00Z'
  },
  {
    id: 'MAT-004',
    name: 'Filter Media',
    code: 'MH-004',
    type: 'Raw Material',
    stock: 450,
    unit: 'Units',
    cost: 45.0,
    reorderLevel: 200,
    status: 'In Stock',
    supplier: 'Filter Systems Inc',
    lastUpdated: '2025-01-24T07:20:00Z'
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'In Stock':
      return 'text-green-400 bg-green-500/10 border-green-500/20'
    case 'Low Stock':
      return 'text-orange-400 bg-orange-500/10 border-orange-500/20'
    case 'Critical':
      return 'text-red-400 bg-red-500/10 border-red-500/20'
    default:
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'In Stock':
      return <CheckCircle className="h-4 w-4" />
    case 'Low Stock':
      return <Clock className="h-4 w-4" />
    case 'Critical':
      return <AlertTriangle className="h-4 w-4" />
    default:
      return <XCircle className="h-4 w-4" />
  }
}

export function Material() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('All')

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'All' || material.type === filterType
    return matchesSearch && matchesFilter
  })

  return (
    <WaterSystemLayout 
      title="Material Management" 
      subtitle="Material inventory, costs, and specifications management"
    >
      <div className="space-y-6">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <KPICard
            title="ACTIVE MATERIALS"
            value="29.9K"
            subtitle="Programs & Recipes"
            icon="activity"
            color="blue"
            chartType="line"
          />
          <KPICard
            title="IN STOCK ITEMS"
            value="29.9K"
            subtitle="Ready to Handling"
            icon="gauge"
            color="green"
            chartType="bar"
          />
          <KPICard
            title="URGENT STOCK"
            value="3"
            subtitle="Reorder Required"
            icon="activity"
            color="orange"
            chartType="circle"
          />
          <KPICard
            title="EXPIRED ITEMS"
            value="1"
            subtitle="Requires Attention"
            icon="activity"
            color="purple"
            chartType="gauge"
          />
        </div>

        {/* Material Management Table */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg backdrop-blur-sm">
          
          {/* Table Header */}
          <div className="p-6 border-b border-slate-700/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Material Management</h3>
              <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Material
              </Button>
            </div>
            
            {/* Search and Filters */}
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search materials..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                />
              </div>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                <Filter className="h-4 w-4 mr-2" />
                All Filters
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                All Types
              </Button>
            </div>
          </div>
          
          {/* Table Content */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/30">
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Material</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Code</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Type</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Stock</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Unit</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Cost/Unit</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Supplier</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMaterials.map((material) => (
                  <tr key={material.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-white">{material.name}</div>
                    </td>
                    <td className="p-4 text-slate-300">{material.code}</td>
                    <td className="p-4 text-slate-300">{material.type}</td>
                    <td className="p-4">
                      <div className="font-medium text-white">{material.stock.toLocaleString()}</div>
                    </td>
                    <td className="p-4 text-slate-300">{material.unit}</td>
                    <td className="p-4 text-slate-300">${material.cost}</td>
                    <td className="p-4">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(material.status)}`}>
                        {getStatusIcon(material.status)}
                        <span className="ml-1">{material.status}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-300">{material.supplier}</td>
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