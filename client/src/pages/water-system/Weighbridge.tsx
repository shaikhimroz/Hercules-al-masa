import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { Scale, Truck, AlertTriangle, CheckCircle, Plus, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

// Mock weighbridge table data based on the provided image
const weighbridgeData = [
  {
    truckId: 1,
    truckPlate: '4234',
    truckDriver: 'Bakri',
    truckMaterial: 'Corn',
    weight: '24T',
    rfidLinked: 'YES',
    orderLinked: 'Intake Line 2'
  },
  {
    truckId: 2,
    truckPlate: '53232',
    truckDriver: 'Ahamd',
    truckMaterial: 'Wheat',
    weight: '35T',
    rfidLinked: 'NO',
    orderLinked: 'NA'
  },
  {
    truckId: 3,
    truckPlate: '7845',
    truckDriver: 'Sami',
    truckMaterial: 'Rice',
    weight: '28T',
    rfidLinked: 'YES',
    orderLinked: 'Processing Line 1'
  },
  {
    truckId: 4,
    truckPlate: '9123',
    truckDriver: 'Omar',
    truckMaterial: 'Barley',
    weight: '31T',
    rfidLinked: 'YES',
    orderLinked: 'Storage Bay A'
  },
  {
    truckId: 5,
    truckPlate: '2156',
    truckDriver: 'Ali',
    truckMaterial: 'Corn',
    weight: '26T',
    rfidLinked: 'NO',
    orderLinked: 'NA'
  },
  {
    truckId: 6,
    truckPlate: '8907',
    truckDriver: 'Hassan',
    truckMaterial: 'Soybean',
    weight: '33T',
    rfidLinked: 'YES',
    orderLinked: 'Intake Line 1'
  },
  {
    truckId: 7,
    truckPlate: '4512',
    truckDriver: 'Khalid',
    truckMaterial: 'Wheat',
    weight: '29T',
    rfidLinked: 'NO',
    orderLinked: 'NA'
  },
  {
    truckId: 8,
    truckPlate: '3678',
    truckDriver: 'Fahad',
    truckMaterial: 'Rice',
    weight: '32T',
    rfidLinked: 'YES',
    orderLinked: 'Processing Line 2'
  }
]

export function Weighbridge() {
  const [filters, setFilters] = useState({
    truckId: '',
    truckPlate: '',
    truckDriver: '',
    truckMaterial: 'all',
    rfidLinked: 'all',
    orderLinked: 'all'
  })

  // Get unique values for filter options
  const uniqueMaterials = [...new Set(weighbridgeData.map(item => item.truckMaterial))].sort()
  const uniqueOrders = [...new Set(weighbridgeData.map(item => item.orderLinked).filter(order => order !== 'NA'))].sort()

  // Filter the table data based on current filters
  const filteredWeighbridgeData = weighbridgeData.filter(item => {
    return (
      (filters.truckId === '' || item.truckId.toString().includes(filters.truckId)) &&
      (filters.truckPlate === '' || item.truckPlate.toLowerCase().includes(filters.truckPlate.toLowerCase())) &&
      (filters.truckDriver === '' || item.truckDriver.toLowerCase().includes(filters.truckDriver.toLowerCase())) &&
      (filters.truckMaterial === 'all' || item.truckMaterial === filters.truckMaterial) &&
      (filters.rfidLinked === 'all' || item.rfidLinked === filters.rfidLinked) &&
      (filters.orderLinked === 'all' || item.orderLinked === filters.orderLinked)
    )
  })

  const clearFilters = () => {
    setFilters({
      truckId: '',
      truckPlate: '',
      truckDriver: '',
      truckMaterial: 'all',
      rfidLinked: 'all',
      orderLinked: 'all'
    })
  }

  return (
    <WaterSystemLayout 
      title="Weighbridge Management" 
      subtitle="Vehicle weighing, truck logging, and weight management"
    >
      <div className="space-y-6">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <KPICard
            title="TOTAL TRUCKS"
            value="1"
            icon="gauge"
            color="blue"
            chartType="bar"
          />
          <KPICard
            title="ACTIVE BAYS"
            value="1"
            icon="activity"
            color="orange"
            chartType="circle"
          />
          <KPICard
            title="WEIGHING"
            value="0"
            icon="pump"
            color="purple"
            chartType="line"
          />
          <KPICard
            title="COMPLETE TODAY"
            value="1"
            icon="water"
            color="green"
            chartType="gauge"
          />
        </div>

        {/* Filter Section */}
        <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200 mb-4 light:shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-white light:text-gray-900 flex items-center gap-2 text-lg">
              <Filter className="h-4 w-4 text-cyan-400 light:text-blue-600" />
              Weighbridge Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Truck ID</label>
                <Input
                  type="text"
                  placeholder="Search ID..."
                  value={filters.truckId}
                  onChange={(e) => setFilters({ ...filters, truckId: e.target.value })}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm"
                />
              </div>
              
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Truck Plate</label>
                <Input
                  type="text"
                  placeholder="Search plate..."
                  value={filters.truckPlate}
                  onChange={(e) => setFilters({ ...filters, truckPlate: e.target.value })}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm"
                />
              </div>
              
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Driver</label>
                <Input
                  type="text"
                  placeholder="Search driver..."
                  value={filters.truckDriver}
                  onChange={(e) => setFilters({ ...filters, truckDriver: e.target.value })}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm"
                />
              </div>
              
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Material</label>
                <Select onValueChange={(value) => setFilters({ ...filters, truckMaterial: value })}>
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
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">RFID Linked</label>
                <Select onValueChange={(value) => setFilters({ ...filters, rfidLinked: value })}>
                  <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="YES">YES</SelectItem>
                    <SelectItem value="NO">NO</SelectItem>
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

        {/* Weighbridge Data Table */}
        <div className="bg-slate-950/50 light:bg-white border border-slate-700/30 light:border-gray-200 rounded-lg backdrop-blur-sm light:shadow-lg">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-700/30 light:border-gray-200">
            <h3 className="text-lg font-semibold text-white light:text-gray-900">Weighbridge Data Table</h3>
          </div>
          
          {/* Data Table */}
          <div className="p-6">
            <div className="rounded-md border border-slate-700/30 light:border-gray-200">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/50 light:hover:bg-gray-50">
                    <TableHead className="text-white light:text-gray-900 font-semibold">Truck ID</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Truck Plate</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Truck Driver</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Truck Material</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Weight</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">RFID Linked</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Order Linked</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredWeighbridgeData.map((item, index) => (
                    <TableRow 
                      key={index} 
                      className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/30 light:hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="text-white light:text-gray-900 font-medium">
                        {item.truckId}
                      </TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">
                        {item.truckPlate}
                      </TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">
                        {item.truckDriver}
                      </TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">
                        {item.truckMaterial}
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/10 light:bg-yellow-100 border border-yellow-500/20 light:border-yellow-300 text-yellow-400 light:text-yellow-600">
                          {item.weight}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.rfidLinked === 'YES' 
                            ? 'text-green-400 light:text-green-600 bg-green-500/10 light:bg-green-100 border border-green-500/20 light:border-green-300' 
                            : 'text-red-400 light:text-red-600 bg-red-500/10 light:bg-red-100 border border-red-500/20 light:border-red-300'
                        }`}>
                          {item.rfidLinked}
                        </span>
                      </TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">
                        <span className={item.orderLinked === 'NA' ? 'text-slate-500 light:text-gray-400 italic' : ''}>
                          {item.orderLinked}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}