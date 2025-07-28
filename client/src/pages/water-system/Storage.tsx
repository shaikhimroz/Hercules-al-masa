import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { AlertTriangle, CheckCircle, Clock, TrendingUp, Filter, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

// Mock storage tank data
const tanks = [
  {
    id: 'SILO-01',
    name: 'Silo #1',
    material: 'Corn',
    capacity: 1000,
    current: 840,
    temperature: 25.5,
    humidity: 45.2,
    lastUpdated: '2 mins ago',
    status: 'Online',
    utilization: 84
  },
  {
    id: 'SILO-02', 
    name: 'Silo #2',
    material: 'Wheat Feed',
    capacity: 800,
    current: 344,
    temperature: 23.8,
    humidity: 42.1,
    lastUpdated: '5 mins ago',
    status: 'Warning',
    utilization: 43
  },
  {
    id: 'SILO-03',
    name: 'Silo #3',
    material: 'Soybean',
    capacity: 900,
    current: 756,
    temperature: 24.2,
    humidity: 38.7,
    lastUpdated: '1 min ago',
    status: 'Online',
    utilization: 84
  },
  {
    id: 'SILO-04',
    name: 'Silo #4',
    material: 'Barley',
    capacity: 600,
    current: 0,
    temperature: 22.1,
    humidity: 35.8,
    lastUpdated: '3 mins ago',
    status: 'Offline',
    utilization: 0
  },
  {
    id: 'SILO-05',
    name: 'Silo #5',
    material: 'Rice Meal',
    capacity: 750,
    current: 525,
    temperature: 26.1,
    humidity: 41.5,
    lastUpdated: '4 mins ago',
    status: 'Online',
    utilization: 70
  },
  {
    id: 'SILO-06',
    name: 'Silo #6', 
    material: 'Mixed Feed',
    capacity: 850,
    current: 127,
    temperature: 24.7,
    humidity: 39.2,
    lastUpdated: '2 mins ago',
    status: 'Warning',
    utilization: 15
  }
]

// Mock bin material data
const binMaterials = [
  {
    binName: '101',
    materialName: 'Corn',
    materialCode: '100215',
    hlActive: true,
    lockActive: false
  },
  {
    binName: '102',
    materialName: 'Wheat Feed',
    materialCode: '100216',
    hlActive: true,
    lockActive: true
  },
  {
    binName: '103',
    materialName: 'Soybean',
    materialCode: '100217',
    hlActive: false,
    lockActive: false
  },
  {
    binName: '104',
    materialName: 'Barley',
    materialCode: '100218',
    hlActive: true,
    lockActive: false
  },
  {
    binName: '105',
    materialName: 'Rice Meal',
    materialCode: '100219',
    hlActive: true,
    lockActive: true
  },
  {
    binName: '106',
    materialName: 'Mixed Feed',
    materialCode: '100220',
    hlActive: false,
    lockActive: false
  },
  {
    binName: '107',
    materialName: 'Oat Meal',
    materialCode: '100221',
    hlActive: true,
    lockActive: false
  },
  {
    binName: '108',
    materialName: 'Sunflower Meal',
    materialCode: '100222',
    hlActive: true,
    lockActive: true
  },
  {
    binName: '109',
    materialName: 'Canola Meal',
    materialCode: '100223',
    hlActive: false,
    lockActive: false
  },
  {
    binName: '110',
    materialName: 'Pea Protein',
    materialCode: '100224',
    hlActive: true,
    lockActive: false
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Online':
      return 'text-green-400 light:text-green-600 bg-green-500/10 light:bg-green-100 border-green-500/20 light:border-green-300'
    case 'Warning':
      return 'text-orange-400 light:text-orange-600 bg-orange-500/10 light:bg-orange-100 border-orange-500/20 light:border-orange-300'
    case 'Offline':
      return 'text-red-400 light:text-red-600 bg-red-500/10 light:bg-red-100 border-red-500/20 light:border-red-300'
    default:
      return 'text-slate-400 light:text-slate-600 bg-slate-500/10 light:bg-slate-100 border-slate-500/20 light:border-slate-300'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Online':
      return <CheckCircle className="h-4 w-4" />
    case 'Warning':
      return <AlertTriangle className="h-4 w-4" />  
    case 'Offline':
      return <Clock className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

const getLevelColor = (utilization: number) => {
  if (utilization >= 80) return 'from-cyan-500 to-blue-500'
  if (utilization >= 50) return 'from-blue-500 to-cyan-500'
  if (utilization >= 20) return 'from-orange-500 to-yellow-500'
  return 'from-gray-500 to-gray-600'
}

export function Storage() {
  const [filters, setFilters] = useState({
    binName: '',
    materialName: '',
    materialCode: '',
    hlActive: 'all',
    lockActive: 'all'
  })

  // Get unique values for filter options
  const uniqueMaterials = [...new Set(binMaterials.map(item => item.materialName))].sort()
  const uniqueCodes = [...new Set(binMaterials.map(item => item.materialCode))].sort()
  const uniqueBins = [...new Set(binMaterials.map(item => item.binName))].sort()

  // Filter the data based on current filters
  const filteredBinMaterials = binMaterials.filter(item => {
    return (
      (filters.binName === '' || item.binName.toLowerCase().includes(filters.binName.toLowerCase())) &&
      (filters.materialName === 'all' || filters.materialName === '' || item.materialName === filters.materialName) &&
      (filters.materialCode === 'all' || filters.materialCode === '' || item.materialCode === filters.materialCode) &&
      (filters.hlActive === 'all' || (filters.hlActive === 'true' ? item.hlActive : !item.hlActive)) &&
      (filters.lockActive === 'all' || (filters.lockActive === 'true' ? item.lockActive : !item.lockActive))
    )
  })

  const clearFilters = () => {
    setFilters({
      binName: '',
      materialName: '',
      materialCode: '',
      hlActive: 'all',
      lockActive: 'all'
    })
  }

  return (
    <WaterSystemLayout 
      title="Storage Management" 
      subtitle="Real-time monitoring of silos and raw levels"
    >
      <div className="space-y-6">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <KPICard
            title="TOTAL SILOS"
            value="6"
            subtitle="Available"
            icon="gauge"
            color="blue"
            chartType="bar"
          />
          <KPICard
            title="CAPACITY USED"
            value="59.2%"
            subtitle="Overall Capacity"
            icon="activity"
            color="cyan"
            chartType="circle"
          />
          <KPICard
            title="ACTIVE SILOS"
            value="4"
            subtitle="Units in Use"
            icon="water"
            color="green"
            chartType="line"
          />
          <KPICard
            title="ALERTS"
            value="2"
            subtitle="Low Capacity"
            icon="activity"
            color="orange"
            chartType="gauge"
          />
        </div>

        {/* Filter Section */}
        <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200 mb-4 light:shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-white light:text-gray-900 flex items-center gap-2 text-lg">
              <Filter className="h-4 w-4 text-cyan-400 light:text-blue-600" />
              Bin Materials Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Bin Name</label>
                <Input
                  type="text"
                  placeholder="Search bin..."
                  value={filters.binName}
                  onChange={(e) => setFilters({ ...filters, binName: e.target.value })}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm"
                />
              </div>
              
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Material Name</label>
                <Select onValueChange={(value) => setFilters({ ...filters, materialName: value })}>
                  <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                    <SelectValue placeholder="All Materials" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                    <SelectItem value="all">All Materials</SelectItem>
                    {uniqueMaterials.map(material => (
                      <SelectItem key={material} value={material}>{material}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Material Code</label>
                <Select onValueChange={(value) => setFilters({ ...filters, materialCode: value })}>
                  <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                    <SelectValue placeholder="All Codes" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                    <SelectItem value="all">All Codes</SelectItem>
                    {uniqueCodes.map(code => (
                      <SelectItem key={code} value={code}>{code}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">HL Active</label>
                <Select onValueChange={(value) => setFilters({ ...filters, hlActive: value })}>
                  <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="true">Active (TRUE)</SelectItem>
                    <SelectItem value="false">Inactive (FALSE)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Lock Active</label>
                <Select onValueChange={(value) => setFilters({ ...filters, lockActive: value })}>
                  <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="true">Locked (TRUE)</SelectItem>
                    <SelectItem value="false">Unlocked (FALSE)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-end gap-2">
                <Button
                  onClick={clearFilters}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 light:border-gray-500 text-slate-300 light:text-gray-700 hover:bg-slate-700 light:hover:bg-gray-100 light:hover:text-gray-800 bg-transparent light:bg-white h-8"
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bin Materials Data Table */}
        <div className="bg-slate-950/50 light:bg-white border border-slate-700/30 light:border-gray-200 rounded-lg backdrop-blur-sm light:shadow-lg">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-700/30 light:border-gray-200">
            <h3 className="text-lg font-semibold text-white light:text-gray-900">Bin Materials Configuration</h3>
          </div>
          
          {/* Data Table */}
          <div className="p-6">
            <div className="rounded-md border border-slate-700/30 light:border-gray-200">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/50 light:hover:bg-gray-50">
                    <TableHead className="text-white light:text-gray-900 font-semibold">Bin Name</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Material Name</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Material Code</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">HL Active</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Lock Active</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredBinMaterials.map((item, index) => (
                    <TableRow 
                      key={index} 
                      className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/30 light:hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="text-white light:text-gray-900 font-medium">
                        {item.binName}
                      </TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">
                        {item.materialName}
                      </TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">
                        {item.materialCode}
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.hlActive 
                            ? 'text-green-400 light:text-green-600 bg-green-500/10 light:bg-green-100' 
                            : 'text-red-400 light:text-red-600 bg-red-500/10 light:bg-red-100'
                        }`}>
                          {item.hlActive ? 'TRUE' : 'FALSE'}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.lockActive 
                            ? 'text-green-400 light:text-green-600 bg-green-500/10 light:bg-green-100' 
                            : 'text-red-400 light:text-red-600 bg-red-500/10 light:bg-red-100'
                        }`}>
                          {item.lockActive ? 'TRUE' : 'FALSE'}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>

        {/* Storage Management */}
        <div className="bg-slate-950/50 light:bg-white border border-slate-700/30 light:border-gray-200 rounded-lg backdrop-blur-sm light:shadow-lg">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-700/30 light:border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white light:text-gray-900">Storage Management</h3>
              <div className="flex items-center space-x-2">
                <Button variant="outline" className="border-slate-600 light:border-gray-300 text-slate-300 light:text-gray-700 hover:bg-slate-800 light:hover:bg-gray-50">
                  <Filter className="h-4 w-4 mr-2" />
                  All Status
                </Button>
                <Button variant="outline" className="border-slate-600 light:border-gray-300 text-slate-300 light:text-gray-700 hover:bg-slate-800 light:hover:bg-gray-50">
                  All Silos
                </Button>
              </div>
            </div>
          </div>
          
          {/* Tank Grid */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tanks.map((tank) => (
                <div key={tank.id} className="bg-slate-900/50 light:bg-gray-50 border border-slate-700/30 light:border-gray-200 rounded-lg p-4 
                                               hover:shadow-lg hover:shadow-cyan-500/20 light:hover:shadow-blue-500/20 transition-all duration-300 group light:shadow-md">
                  
                  {/* Tank Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-white light:text-gray-900">{tank.name}</h4>
                      <p className="text-sm text-slate-400 light:text-gray-600">{tank.material}</p>
                    </div>
                    <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(tank.status)}`}>
                      {getStatusIcon(tank.status)}
                      <span className="ml-1">{tank.status}</span>
                    </div>
                  </div>
                  
                  {/* Tank Level Visualization */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-300 light:text-gray-600">Level</span>
                      <span className="text-sm font-medium text-white light:text-gray-900">{tank.utilization}%</span>
                    </div>
                    
                    {/* Visual Tank */}
                    <div className="relative bg-slate-800 light:bg-gray-200 rounded-lg h-24 overflow-hidden border border-slate-600/30 light:border-gray-300">
                      <div 
                        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${getLevelColor(tank.utilization)} 
                                   transition-all duration-500 rounded-lg`}
                        style={{height: `${tank.utilization}%`}}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/20 
                                        animate-pulse"></div>
                      </div>
                      
                      {/* Level Indicator */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-medium text-white light:text-gray-900 bg-black/50 light:bg-white/90 light:border light:border-gray-300 px-2 py-1 rounded">
                          {tank.current.toLocaleString()} / {tank.capacity.toLocaleString()} kg
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Tank Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400 light:text-gray-600">Temperature</div>
                      <div className="text-white light:text-gray-900 font-medium">{tank.temperature}°C</div>
                    </div>
                    <div>
                      <div className="text-slate-400 light:text-gray-600">Humidity</div>
                      <div className="text-white light:text-gray-900 font-medium">{tank.humidity}%</div>
                    </div>
                  </div>
                  
                  {/* Footer */}
                  <div className="mt-4 pt-4 border-t border-slate-700/30 light:border-gray-200 flex items-center justify-between">
                    <span className="text-xs text-slate-400 light:text-gray-500">Updated {tank.lastUpdated}</span>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" className="text-cyan-400 light:text-blue-600 hover:bg-cyan-400/10 light:hover:bg-blue-50 text-xs">
                        Details
                      </Button>
                      <Button variant="ghost" size="sm" className="text-slate-400 light:text-gray-600 hover:bg-slate-700/50 light:hover:bg-gray-100 text-xs">
                        Control
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}