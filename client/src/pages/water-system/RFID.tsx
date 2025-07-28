import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { Radio, Search, MapPin, Clock, CheckCircle, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

// Mock RFID tag data
const rfidTags = [
  {
    id: 'RFID-001',
    tagID: 'RFD-001',
    lastSeen: 'Zone A - Intake Bay 1',
    batteryLevel: 85,
    signalStrength: 92,
    status: 'Active',
    material: 'Wheat Feed',
    container: 'Container #1',
    lastUpdate: '2 mins ago'
  },
  {
    id: 'RFID-002', 
    tagID: 'RFD-002',
    lastSeen: 'Zone B - Storage Silo 3',
    batteryLevel: 67,
    signalStrength: 88,
    status: 'Active',
    material: 'Corn Meal',
    container: 'Container #2',
    lastUpdate: '5 mins ago'
  },
  {
    id: 'RFID-003',
    tagID: 'RFD-003', 
    lastSeen: 'Zone C - Processing Line 2',
    batteryLevel: 23,
    signalStrength: 45,
    status: 'Low Signal',
    material: 'Soybean',
    container: 'Container #3',
    lastUpdate: '8 mins ago'
  }
]

// Mock RFID table data based on the provided image
const rfidTableData = [
  {
    rfidNumber: 1,
    rfidUsed: 'Yes',
    rfidLinkedToOrder: 'Intake Line 1'
  },
  {
    rfidNumber: 2,
    rfidUsed: 'No',
    rfidLinkedToOrder: 'NA'
  },
  {
    rfidNumber: 3,
    rfidUsed: 'Yes',
    rfidLinkedToOrder: 'Processing Line 2'
  },
  {
    rfidNumber: 4,
    rfidUsed: 'Yes',
    rfidLinkedToOrder: 'Storage Bay A'
  },
  {
    rfidNumber: 5,
    rfidUsed: 'No',
    rfidLinkedToOrder: 'NA'
  },
  {
    rfidNumber: 6,
    rfidUsed: 'Yes',
    rfidLinkedToOrder: 'Intake Line 3'
  },
  {
    rfidNumber: 7,
    rfidUsed: 'No',
    rfidLinkedToOrder: 'NA'
  },
  {
    rfidNumber: 8,
    rfidUsed: 'Yes',
    rfidLinkedToOrder: 'Processing Line 1'
  },
  {
    rfidNumber: 9,
    rfidUsed: 'Yes',
    rfidLinkedToOrder: 'Storage Bay B'
  },
  {
    rfidNumber: 10,
    rfidUsed: 'No',
    rfidLinkedToOrder: 'NA'
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active':
      return 'text-green-400 bg-green-500/10 border-green-500/20'
    case 'Low Signal':
      return 'text-orange-400 bg-orange-500/10 border-orange-500/20'
    case 'Offline':
      return 'text-red-400 bg-red-500/10 border-red-500/20'
    default:
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Active':
      return <CheckCircle className="h-4 w-4" />
    case 'Low Signal':
      return <Radio className="h-4 w-4" />
    case 'Offline':
      return <Clock className="h-4 w-4" />
    default:
      return <Radio className="h-4 w-4" />
  }
}

const getBatteryColor = (level: number) => {
  if (level >= 70) return 'from-green-500 to-green-400'
  if (level >= 30) return 'from-orange-500 to-orange-400'
  return 'from-red-500 to-red-400'
}

const getSignalColor = (strength: number) => {
  if (strength >= 80) return 'from-green-500 to-green-400'
  if (strength >= 50) return 'from-orange-500 to-orange-400'
  return 'from-red-500 to-red-400'
}

export function RFID() {
  const [searchTerm, setSearchTerm] = useState('')
  const [tableFilters, setTableFilters] = useState({
    rfidNumber: '',
    rfidUsed: 'all',
    rfidLinkedToOrder: 'all'
  })

  const filteredTags = rfidTags.filter(tag => 
    tag.tagID.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tag.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tag.lastSeen.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Get unique values for filter options
  const uniqueOrders = [...new Set(rfidTableData.map(item => item.rfidLinkedToOrder).filter(order => order !== 'NA'))].sort()

  // Filter the table data based on current filters
  const filteredTableData = rfidTableData.filter(item => {
    return (
      (tableFilters.rfidNumber === '' || item.rfidNumber.toString().includes(tableFilters.rfidNumber)) &&
      (tableFilters.rfidUsed === 'all' || item.rfidUsed === tableFilters.rfidUsed) &&
      (tableFilters.rfidLinkedToOrder === 'all' || item.rfidLinkedToOrder === tableFilters.rfidLinkedToOrder)
    )
  })

  const clearTableFilters = () => {
    setTableFilters({
      rfidNumber: '',
      rfidUsed: 'all',
      rfidLinkedToOrder: 'all'
    })
  }

  return (
    <WaterSystemLayout 
      title="RFID Tracking System" 
      subtitle="Real-time RFID tracking and inventory monitoring"
    >
      <div className="space-y-6">
        
        {/* RFID Tag Search */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white mb-4">RFID Tag Search</h3>
          
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by Tracking Activity Number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
              Search RFID Tag
            </Button>
          </div>
        </div>

        {/* RFID Table Filter Section */}
        <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200 mb-4 light:shadow-md">
          <CardHeader className="pb-3">
            <CardTitle className="text-white light:text-gray-900 flex items-center gap-2 text-lg">
              <Filter className="h-4 w-4 text-cyan-400 light:text-blue-600" />
              RFID Table Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">RFID Number</label>
                <Input
                  type="text"
                  placeholder="Search number..."
                  value={tableFilters.rfidNumber}
                  onChange={(e) => setTableFilters({ ...tableFilters, rfidNumber: e.target.value })}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm"
                />
              </div>
              
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">RFID Used</label>
                <Select onValueChange={(value) => setTableFilters({ ...tableFilters, rfidUsed: value })}>
                  <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="Yes">Yes</SelectItem>
                    <SelectItem value="No">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Linked to Order</label>
                <Select onValueChange={(value) => setTableFilters({ ...tableFilters, rfidLinkedToOrder: value })}>
                  <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                    <SelectValue placeholder="All Orders" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                    <SelectItem value="all">All Orders</SelectItem>
                    <SelectItem value="NA">Not Assigned (NA)</SelectItem>
                    {uniqueOrders.map(order => (
                      <SelectItem key={order} value={order}>{order}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-end gap-2">
                <Button
                  onClick={clearTableFilters}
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

        {/* RFID Data Table */}
        <div className="bg-slate-950/50 light:bg-white border border-slate-700/30 light:border-gray-200 rounded-lg backdrop-blur-sm light:shadow-lg">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-700/30 light:border-gray-200">
            <h3 className="text-lg font-semibold text-white light:text-gray-900">RFID Configuration Table</h3>
          </div>
          
          {/* Data Table */}
          <div className="p-6">
            <div className="rounded-md border border-slate-700/30 light:border-gray-200">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/50 light:hover:bg-gray-50">
                    <TableHead className="text-white light:text-gray-900 font-semibold">RFID Number</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">RFID Used</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">RFID Linked to Order</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTableData.map((item, index) => (
                    <TableRow 
                      key={index} 
                      className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/30 light:hover:bg-gray-50 transition-colors"
                    >
                      <TableCell className="text-white light:text-gray-900 font-medium">
                        {item.rfidNumber}
                      </TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          item.rfidUsed === 'Yes' 
                            ? 'text-green-400 light:text-green-600 bg-green-500/10 light:bg-green-100 border border-green-500/20 light:border-green-300' 
                            : 'text-red-400 light:text-red-600 bg-red-500/10 light:bg-red-100 border border-red-500/20 light:border-red-300'
                        }`}>
                          {item.rfidUsed}
                        </span>
                      </TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">
                        <span className={item.rfidLinkedToOrder === 'NA' ? 'text-slate-500 light:text-gray-400 italic' : ''}>
                          {item.rfidLinkedToOrder}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>

        {/* RFID Tags Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTags.map((tag) => (
            <div key={tag.id} className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-6 
                                         backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-500/20 
                                         transition-all duration-300 group">
              
              {/* Tag Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <Radio className="h-5 w-5 text-cyan-400 mr-2" />
                  <h4 className="font-semibold text-white">{tag.tagID}</h4>
                </div>
                <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(tag.status)}`}>
                  {getStatusIcon(tag.status)}
                  <span className="ml-1">{tag.status}</span>
                </div>
              </div>

              {/* Location */}
              <div className="mb-4">
                <div className="flex items-center text-sm text-slate-300 mb-1">
                  <MapPin className="h-4 w-4 mr-2" />
                  <span>Last Seen</span>
                </div>
                <div className="text-white font-medium">{tag.lastSeen}</div>
              </div>

              {/* Material & Container */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-xs text-slate-400 mb-1">Material</div>
                  <div className="text-sm text-white font-medium">{tag.material}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 mb-1">Container</div>
                  <div className="text-sm text-white font-medium">{tag.container}</div>
                </div>
              </div>

              {/* Battery Level */}
              <div className="mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400">Battery</span>
                  <span className="text-xs text-white font-medium">{tag.batteryLevel}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div 
                    className={`bg-gradient-to-r ${getBatteryColor(tag.batteryLevel)} h-2 rounded-full transition-all duration-500`}
                    style={{width: `${tag.batteryLevel}%`}}
                  ></div>
                </div>
              </div>

              {/* Signal Strength */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400">Signal</span>
                  <span className="text-xs text-white font-medium">{tag.signalStrength}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div 
                    className={`bg-gradient-to-r ${getSignalColor(tag.signalStrength)} h-2 rounded-full transition-all duration-500`}
                    style={{width: `${tag.signalStrength}%`}}
                  ></div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Updated {tag.lastUpdate}</span>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" className="text-cyan-400 hover:bg-cyan-400/10 text-xs">
                    Track
                  </Button>
                  <Button variant="ghost" size="sm" className="text-slate-400 hover:bg-slate-700/50 text-xs">
                    Details
                  </Button>
                </div>
              </div>

              {/* Scanning Animation */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 
                              transition-opacity duration-500 rounded-lg overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent 
                                via-cyan-400/60 to-transparent animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent 
                                via-cyan-400/60 to-transparent animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </WaterSystemLayout>
  )
}