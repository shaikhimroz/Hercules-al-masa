import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { Truck, Package, Calendar, MapPin, CheckCircle, Clock, FileText, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Mock data for Intake Lines
const intakeLine1Data = [
  { id: 1, orderNumber: 'IL1-001', truckId: 'TRK-4234', material: 'Wheat', quantity: '25T', status: 'Active', timestamp: '2025-01-28 09:30' },
  { id: 2, orderNumber: 'IL1-002', truckId: 'TRK-5671', material: 'Corn', quantity: '30T', status: 'Completed', timestamp: '2025-01-28 08:15' },
  { id: 3, orderNumber: 'IL1-003', truckId: 'TRK-8902', material: 'Rice', quantity: '28T', status: 'Pending', timestamp: '2025-01-28 10:45' }
]

const intakeLine2Data = [
  { id: 1, orderNumber: 'IL2-001', truckId: 'TRK-1245', material: 'Barley', quantity: '32T', status: 'Active', timestamp: '2025-01-28 09:00' },
  { id: 2, orderNumber: 'IL2-002', truckId: 'TRK-3456', material: 'Soybean', quantity: '27T', status: 'Completed', timestamp: '2025-01-28 07:30' },
  { id: 3, orderNumber: 'IL2-003', truckId: 'TRK-7890', material: 'Wheat', quantity: '35T', status: 'Processing', timestamp: '2025-01-28 11:15' }
]

const mineralIntakeData = [
  { id: 1, orderNumber: 'MI-001', truckId: 'TRK-2468', material: 'Limestone', quantity: '40T', status: 'Active', timestamp: '2025-01-28 08:45' },
  { id: 2, orderNumber: 'MI-002', truckId: 'TRK-1357', material: 'Salt', quantity: '15T', status: 'Completed', timestamp: '2025-01-28 06:20' },
  { id: 3, orderNumber: 'MI-003', truckId: 'TRK-9753', material: 'Phosphate', quantity: '22T', status: 'Pending', timestamp: '2025-01-28 12:00' }
]

const outloading1Data = [
  { id: 1, orderNumber: 'OL1-001', truckId: 'TRK-4567', product: 'Feed Mix A', quantity: '28T', destination: 'Farm Alpha', status: 'Loading', timestamp: '2025-01-28 09:20' },
  { id: 2, orderNumber: 'OL1-002', truckId: 'TRK-8901', product: 'Chicken Feed', quantity: '35T', destination: 'Poultry Corp', status: 'Completed', timestamp: '2025-01-28 07:45' },
  { id: 3, orderNumber: 'OL1-003', truckId: 'TRK-2345', product: 'Cattle Feed', quantity: '42T', destination: 'Ranch Beta', status: 'Scheduled', timestamp: '2025-01-28 13:30' }
]

const outloading2Data = [
  { id: 1, orderNumber: 'OL2-001', truckId: 'TRK-6789', product: 'Premium Mix', quantity: '38T', destination: 'Elite Farms', status: 'Loading', timestamp: '2025-01-28 10:10' },
  { id: 2, orderNumber: 'OL2-002', truckId: 'TRK-1234', product: 'Organic Feed', quantity: '25T', destination: 'Green Valley', status: 'Completed', timestamp: '2025-01-28 08:30' },
  { id: 3, orderNumber: 'OL2-003', truckId: 'TRK-5678', product: 'Layer Feed', quantity: '30T', destination: 'Egg Corp', status: 'Preparing', timestamp: '2025-01-28 14:15' }
]

const outloading3Data = [
  { id: 1, orderNumber: 'OL3-001', truckId: 'TRK-9876', product: 'Swine Feed', quantity: '33T', destination: 'Pork Industries', status: 'Loading', timestamp: '2025-01-28 09:45' },
  { id: 2, orderNumber: 'OL3-002', truckId: 'TRK-5432', product: 'Fish Feed', quantity: '20T', destination: 'Aqua Farms', status: 'Completed', timestamp: '2025-01-28 07:00' },
  { id: 3, orderNumber: 'OL3-003', truckId: 'TRK-8765', product: 'Turkey Feed', quantity: '36T', destination: 'Turkey Ranch', status: 'Scheduled', timestamp: '2025-01-28 15:00' }
]

const bulkLineData = [
  { id: 1, orderNumber: 'BL-001', truckId: 'TRK-1111', product: 'Bulk Grain', quantity: '50T', destination: 'Export Terminal', status: 'Loading', timestamp: '2025-01-28 10:30' },
  { id: 2, orderNumber: 'BL-002', truckId: 'TRK-2222', product: 'Raw Material', quantity: '45T', destination: 'Processing Plant', status: 'Completed', timestamp: '2025-01-28 08:00' },
  { id: 3, orderNumber: 'BL-003', truckId: 'TRK-3333', product: 'Feed Ingredient', quantity: '38T', destination: 'Distributor A', status: 'Preparing', timestamp: '2025-01-28 16:00' }
]

const ptLineData = [
  { id: 1, orderNumber: 'PT-001', truckId: 'TRK-4444', product: 'Processed Feed', quantity: '29T', destination: 'Regional Hub', status: 'Loading', timestamp: '2025-01-28 11:00' },
  { id: 2, orderNumber: 'PT-002', truckId: 'TRK-5555', product: 'Special Mix', quantity: '32T', destination: 'Premium Farms', status: 'Completed', timestamp: '2025-01-28 09:15' },
  { id: 3, orderNumber: 'PT-003', truckId: 'TRK-6666', product: 'Custom Blend', quantity: '27T', destination: 'Custom Client', status: 'Scheduled', timestamp: '2025-01-28 17:30' }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completed':
      return 'text-green-400 light:text-green-600 bg-green-500/10 light:bg-green-100 border-green-500/20 light:border-green-300'
    case 'Active':
    case 'Loading':
      return 'text-blue-400 light:text-blue-600 bg-blue-500/10 light:bg-blue-100 border-blue-500/20 light:border-blue-300'
    case 'Pending':
    case 'Scheduled':
      return 'text-orange-400 light:text-orange-600 bg-orange-500/10 light:bg-orange-100 border-orange-500/20 light:border-orange-300'
    case 'Processing':
    case 'Preparing':
      return 'text-purple-400 light:text-purple-600 bg-purple-500/10 light:bg-purple-100 border-purple-500/20 light:border-purple-300'
    default:
      return 'text-slate-400 light:text-slate-600 bg-slate-500/10 light:bg-slate-100 border-slate-500/20 light:border-slate-300'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'Completed':
      return <CheckCircle className="h-3 w-3" />
    case 'Active':
    case 'Loading':
    case 'Processing':
      return <Clock className="h-3 w-3" />
    case 'Pending':
    case 'Scheduled':
    case 'Preparing':
      return <Clock className="h-3 w-3" />
    default:
      return <Clock className="h-3 w-3" />
  }
}

// Helper function to render table for intake lines
const renderIntakeTable = (data: any[], title: string) => (
  <div className="bg-slate-950/50 light:bg-white border border-slate-700/30 light:border-gray-200 rounded-lg backdrop-blur-sm light:shadow-lg">
    <div className="p-6 border-b border-slate-700/30 light:border-gray-200">
      <h3 className="text-lg font-semibold text-white light:text-gray-900">{title}</h3>
    </div>
    <div className="p-6">
      <div className="rounded-md border border-slate-700/30 light:border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/50 light:hover:bg-gray-50">
              <TableHead className="text-white light:text-gray-900 font-semibold">Order Number</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Truck ID</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Material</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Quantity</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Status</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow key={item.id} className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/30 light:hover:bg-gray-50 transition-colors">
                <TableCell className="text-cyan-400 light:text-blue-600 font-medium">{item.orderNumber}</TableCell>
                <TableCell className="text-white light:text-gray-900">{item.truckId}</TableCell>
                <TableCell className="text-slate-300 light:text-gray-700">{item.material}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/10 light:bg-yellow-100 border border-yellow-500/20 light:border-yellow-300 text-yellow-400 light:text-yellow-600">
                    {item.quantity}
                  </span>
                </TableCell>
                <TableCell>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                    {getStatusIcon(item.status)}
                    <span className="ml-1">{item.status}</span>
                  </span>
                </TableCell>
                <TableCell className="text-slate-300 light:text-gray-700 text-sm">{item.timestamp}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  </div>
)

// Helper function to render table for outloading lines
const renderOutloadingTable = (data: any[], title: string) => (
  <div className="bg-slate-950/50 light:bg-white border border-slate-700/30 light:border-gray-200 rounded-lg backdrop-blur-sm light:shadow-lg">
    <div className="p-6 border-b border-slate-700/30 light:border-gray-200">
      <h3 className="text-lg font-semibold text-white light:text-gray-900">{title}</h3>
    </div>
    <div className="p-6">
      <div className="rounded-md border border-slate-700/30 light:border-gray-200">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/50 light:hover:bg-gray-50">
              <TableHead className="text-white light:text-gray-900 font-semibold">Order Number</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Truck ID</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Product</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Quantity</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Destination</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Status</TableHead>
              <TableHead className="text-white light:text-gray-900 font-semibold">Timestamp</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item) => (
              <TableRow key={item.id} className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/30 light:hover:bg-gray-50 transition-colors">
                <TableCell className="text-cyan-400 light:text-blue-600 font-medium">{item.orderNumber}</TableCell>
                <TableCell className="text-white light:text-gray-900">{item.truckId}</TableCell>
                <TableCell className="text-slate-300 light:text-gray-700">{item.product}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500/10 light:bg-yellow-100 border border-yellow-500/20 light:border-yellow-300 text-yellow-400 light:text-yellow-600">
                    {item.quantity}
                  </span>
                </TableCell>
                <TableCell className="text-slate-300 light:text-gray-700">{item.destination}</TableCell>
                <TableCell>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(item.status)}`}>
                    {getStatusIcon(item.status)}
                    <span className="ml-1">{item.status}</span>
                  </span>
                </TableCell>
                <TableCell className="text-slate-300 light:text-gray-700 text-sm">{item.timestamp}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  </div>
)

export function Orders() {
  return (
    <WaterSystemLayout 
      title="Orders Management" 
      subtitle="Order processing, bay organization, and fulfillment"
    >
      <div className="space-y-6">
        <Tabs defaultValue="intake-line-1" className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 bg-slate-800/50 light:bg-gray-100">
            <TabsTrigger value="intake-line-1" className="text-xs">INTAKE LINE 1</TabsTrigger>
            <TabsTrigger value="intake-line-2" className="text-xs">INTAKE LINE 2</TabsTrigger>
            <TabsTrigger value="mineral-intake" className="text-xs">Mineral Intake</TabsTrigger>
            <TabsTrigger value="outloading-1" className="text-xs">Outloading 1</TabsTrigger>
            <TabsTrigger value="outloading-2" className="text-xs">Outloading 2</TabsTrigger>
            <TabsTrigger value="outloading-3" className="text-xs">Outloading 3</TabsTrigger>
            <TabsTrigger value="bulk-line" className="text-xs">Bulk Line</TabsTrigger>
            <TabsTrigger value="pt-line" className="text-xs">PT Line</TabsTrigger>
          </TabsList>

          <TabsContent value="intake-line-1" className="space-y-4">
            {renderIntakeTable(intakeLine1Data, "Intake Line 1 Orders")}
          </TabsContent>

          <TabsContent value="intake-line-2" className="space-y-4">
            {renderIntakeTable(intakeLine2Data, "Intake Line 2 Orders")}
          </TabsContent>

          <TabsContent value="mineral-intake" className="space-y-4">
            {renderIntakeTable(mineralIntakeData, "Mineral Intake Orders")}
          </TabsContent>

          <TabsContent value="outloading-1" className="space-y-4">
            {renderOutloadingTable(outloading1Data, "Outloading 1 Orders")}
          </TabsContent>

          <TabsContent value="outloading-2" className="space-y-4">
            {renderOutloadingTable(outloading2Data, "Outloading 2 Orders")}
          </TabsContent>

          <TabsContent value="outloading-3" className="space-y-4">
            {renderOutloadingTable(outloading3Data, "Outloading 3 Orders")}
          </TabsContent>

          <TabsContent value="bulk-line" className="space-y-4">
            {renderOutloadingTable(bulkLineData, "Bulk Line Orders")}
          </TabsContent>

          <TabsContent value="pt-line" className="space-y-4">
            {renderOutloadingTable(ptLineData, "PT Line Orders")}
          </TabsContent>
        </Tabs>
      </div>
    </WaterSystemLayout>
  )
}