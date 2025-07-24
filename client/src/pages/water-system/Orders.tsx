import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { Truck, Package, Calendar, MapPin, CheckCircle, Clock, FileText, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

// Mock order data
const intakeOrders = [
  {
    id: 'INT-001',
    orderID: 'ORD-001',
    truckID: 'ARV-1234',
    material: 'Wheat Feed',
    quantity: 1250,
    unit: 'kg',
    whp: 'WH-A1',
    status: 'In Progress',
    createdAt: '2025-01-24T09:30:00Z'
  },
  {
    id: 'INT-002',
    orderID: 'ORD-002', 
    truckID: 'ARV-5678',
    material: 'Corn Meal',
    quantity: 800,
    unit: 'kg',
    whp: 'WH-B2',
    status: 'Completed',
    createdAt: '2025-01-24T08:15:00Z'
  },
  {
    id: 'INT-003',
    orderID: 'ORD-003',
    truckID: 'ARV-9012',
    material: 'Soybean',
    quantity: 950,
    unit: 'kg', 
    whp: 'WH-C3',
    status: 'Pending',
    createdAt: '2025-01-24T10:45:00Z'
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completed':
      return 'text-green-400 bg-green-500/10 border-green-500/20'
    case 'In Progress':
      return 'text-blue-400 bg-blue-500/10 border-blue-500/20'
    case 'Pending':
      return 'text-orange-400 bg-orange-500/10 border-orange-500/20'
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
    case 'Pending':
      return <Clock className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

export function Orders() {
  const [searchTerm, setSearchTerm] = useState('')
  const [orderType, setOrderType] = useState('intake')

  const filteredOrders = intakeOrders.filter(order => 
    order.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.truckID.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.orderID.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <WaterSystemLayout 
      title="Orders Management" 
      subtitle="Order processing, bay organization, and fulfillment"
    >
      <div className="space-y-6">
        
        {/* Order Management System Header */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-6 backdrop-blur-sm">
          
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Order Management System (OMS)</h3>
            <div className="flex items-center space-x-3">
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                <FileText className="h-4 w-4 mr-2" />
                Export Feed
              </Button>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
                <Search className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>

          {/* Create New Intake Order Form */}
          <div className="bg-slate-900/50 border border-slate-700/30 rounded-lg p-6 mb-6">
            <h4 className="text-md font-semibold text-white mb-4">Create New Intake Order</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm text-slate-300 mb-2">Order Number</label>
                <Input 
                  placeholder="Auto Generated"
                  className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                  disabled
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2">Bay Number</label>
                <Input 
                  placeholder="Select bay..."
                  className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2">Truck ID</label>
                <Input 
                  placeholder="Enter truck ID..."
                  className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2">Material Code</label>
                <Input 
                  placeholder="Select material..."
                  className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                <label className="block text-sm text-slate-300 mb-2">Quantity (kg)</label>
                <Input 
                  placeholder="Enter quantity..."
                  className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2">Destination Silo</label>
                <Input 
                  placeholder="Select silo..."
                  className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-2">WHP Bay</label>
                <Input 
                  placeholder="Auto Assigned"
                  className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                  disabled
                />
              </div>
              <div className="flex items-end">
                <Button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">
                  Create Order
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Intake Orders Table */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg backdrop-blur-sm">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-700/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Intake Orders (7)</h3>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search orders..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder-slate-400 w-64"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/30">
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Order ID</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Truck ID</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Material</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Quantity</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">WHP</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Status</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Created</th>
                  <th className="text-left p-4 text-sm font-medium text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-cyan-400">{order.orderID}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center">
                        <Truck className="h-4 w-4 text-slate-400 mr-2" />
                        <span className="font-medium text-white">{order.truckID}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-300">{order.material}</td>
                    <td className="p-4">
                      <div className="font-medium text-white">{order.quantity.toLocaleString()} {order.unit}</div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 text-slate-400 mr-2" />
                        <span className="text-slate-300">{order.whp}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span className="ml-1">{order.status}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-300 text-sm">
                      {new Date(order.createdAt).toLocaleString()}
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