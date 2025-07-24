import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { Scale, Truck, AlertTriangle, CheckCircle, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

// Mock weighbridge operations data
const operations = [
  {
    id: 'WB-001',
    truckID: 'AMC-1234',
    grossWeight: 25420,
    tareWeight: 8950,
    netWeight: 16470,
    bay: 1,
    associatedTrucks: 'Tank-001',
    status: 'Complete'
  }
]

export function Weighbridge() {
  const [formData, setFormData] = useState({
    truckNumber: '',
    driverName: '',
    emptyWeight: '',
    material: '',
    tareWeight: '',
    netWeight: ''
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleRegisterTruck = () => {
    // Mock registration logic
    console.log('Registering truck:', formData)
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

        {/* Register New Truck */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg p-6 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white mb-4">Register New Truck</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm text-slate-300 mb-2">Truck Number</label>
              <Input 
                placeholder="e.g. AMC-1234"
                value={formData.truckNumber}
                onChange={(e) => handleInputChange('truckNumber', e.target.value)}
                className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Driver Name</label>
              <Input 
                placeholder="Enter driver name"
                value={formData.driverName}
                onChange={(e) => handleInputChange('driverName', e.target.value)}
                className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Empty weight name</label>
              <Input 
                placeholder="Enter empty weight"
                value={formData.emptyWeight}
                onChange={(e) => handleInputChange('emptyWeight', e.target.value)}
                className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm text-slate-300 mb-2">Material</label>
              <Input 
                placeholder="Select material"
                value={formData.material}
                onChange={(e) => handleInputChange('material', e.target.value)}
                className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Tare weight name</label>
              <Input 
                placeholder="Enter tare weight"
                value={formData.tareWeight}
                onChange={(e) => handleInputChange('tareWeight', e.target.value)}
                className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-300 mb-2">Calc Net of shipment</label>
              <Input 
                placeholder="Auto calculated"
                value={formData.netWeight}
                onChange={(e) => handleInputChange('netWeight', e.target.value)}
                className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                disabled
              />
            </div>
          </div>
          
          <Button 
            onClick={handleRegisterTruck}
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white"
          >
            Register Truck to Scale
          </Button>
        </div>

        {/* Active Operations */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg backdrop-blur-sm">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-700/30">
            <h3 className="text-lg font-semibold text-white">Active Operations (1)</h3>
          </div>
          
          {/* Operations Grid */}
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Operation Card */}
              {operations.map((operation) => (
                <div key={operation.id} className="bg-slate-900/50 border border-slate-700/30 rounded-lg p-6">
                  
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <Truck className="h-5 w-5 text-cyan-400 mr-2" />
                      <h4 className="font-semibold text-white">{operation.truckID}</h4>
                    </div>
                    <div className="flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                                    bg-green-500/10 border border-green-500/20 text-green-400">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {operation.status}
                    </div>
                  </div>
                  
                  {/* Weight Information */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center p-3 bg-slate-800/30 rounded-lg">
                      <div className="text-xs text-slate-400 mb-1">Gross Weight</div>
                      <div className="text-lg font-bold text-white">{operation.grossWeight.toLocaleString()}</div>
                      <div className="text-xs text-slate-400">kg</div>
                    </div>
                    <div className="text-center p-3 bg-slate-800/30 rounded-lg">
                      <div className="text-xs text-slate-400 mb-1">Tare Weight</div>
                      <div className="text-lg font-bold text-white">{operation.tareWeight.toLocaleString()}</div>
                      <div className="text-xs text-slate-400">kg</div>
                    </div>
                  </div>
                  
                  {/* Net Weight - Highlighted */}
                  <div className="text-center p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 
                                  border border-cyan-500/30 rounded-lg mb-4">
                    <div className="text-sm text-cyan-300 mb-1">Net Weight</div>
                    <div className="text-2xl font-bold text-cyan-400">{operation.netWeight.toLocaleString()}</div>
                    <div className="text-sm text-cyan-300">kg</div>
                  </div>
                  
                  {/* Additional Info */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-slate-400">Bay</div>
                      <div className="text-white font-medium">Bay {operation.bay}</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Associated</div>
                      <div className="text-white font-medium">{operation.associatedTrucks}</div>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-slate-700/30">
                    <Button variant="ghost" size="sm" className="text-cyan-400 hover:bg-cyan-400/10 flex-1">
                      View Details
                    </Button>
                    <Button variant="ghost" size="sm" className="text-slate-400 hover:bg-slate-700/50">
                      Print Receipt
                    </Button>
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