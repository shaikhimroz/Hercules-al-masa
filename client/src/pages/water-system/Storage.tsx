import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { Search, Filter, Plus, Settings, MapPin, Package, Warehouse, Container, Archive } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function Storage() {
  return (
    <WaterSystemLayout 
      title="Storage Management" 
      subtitle="Warehouse zones, storage bins, and material assignments"
    >
      <div className="space-y-6">
        
        {/* Storage KPI Cards */}
        <div className="grid grid-cols-6 gap-4">
          <KPICard
            title="TOTAL BINS"
            value="108"
            subtitle="Storage Units"
            icon="activity"
            color="blue"
            chartType="bar"
          />
          <KPICard
            title="OCCUPIED"
            value="78"
            subtitle="Active Bins"
            icon="gauge"
            color="green"
            chartType="gauge"
          />
          <KPICard
            title="AVAILABLE"
            value="30"
            subtitle="Free Capacity"
            icon="activity"
            color="cyan"
            chartType="line"
          />
          <KPICard
            title="ZONES"
            value="4"
            subtitle="Warehouse Areas"
            icon="gauge"
            color="orange"
            chartType="circle"
          />
          <KPICard
            title="CAPACITY"
            value="85%"
            subtitle="Utilization"
            icon="activity"
            color="purple"
            chartType="gauge"
          />
          <KPICard
            title="EFFICIENCY"
            value="92%"
            subtitle="Space Usage"
            icon="gauge"
            color="green"
            chartType="line"
          />
        </div>

        {/* Storage Interface */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg backdrop-blur-sm">
          {/* Bin Materials Filters */}
          <div className="p-6 border-b border-slate-700/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">▼ Bin Materials Filters</h3>
              <Button 
                variant="outline" 
                className="bg-slate-800/50 border-slate-600 text-white hover:bg-slate-700"
              >
                Clear Filters
              </Button>
            </div>
            
            <div className="grid grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Bin Name</label>
                <Input
                  placeholder="Search bins..."
                  className="bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Material Name</label>
                <Select defaultValue="All Materials">
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="All Materials">All Materials</SelectItem>
                    <SelectItem value="Corn">Corn</SelectItem>
                    <SelectItem value="Wheat Feed">Wheat Feed</SelectItem>
                    <SelectItem value="Soybean">Soybean</SelectItem>
                    <SelectItem value="Barley">Barley</SelectItem>
                    <SelectItem value="Rice Meal">Rice Meal</SelectItem>
                    <SelectItem value="Mixed Feed">Mixed Feed</SelectItem>
                    <SelectItem value="Oat Meal">Oat Meal</SelectItem>
                    <SelectItem value="Sunflower Meal">Sunflower Meal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Material Code</label>
                <Select defaultValue="All Codes">
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="All Codes">All Codes</SelectItem>
                    <SelectItem value="INM215">INM215</SelectItem>
                    <SelectItem value="INM216">INM216</SelectItem>
                    <SelectItem value="INM217">INM217</SelectItem>
                    <SelectItem value="INM218">INM218</SelectItem>
                    <SelectItem value="INM219">INM219</SelectItem>
                    <SelectItem value="INM220">INM220</SelectItem>
                    <SelectItem value="INM221">INM221</SelectItem>
                    <SelectItem value="INM222">INM222</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">HR Active</label>
                <Select defaultValue="All Status">
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="All Status">All Status</SelectItem>
                    <SelectItem value="TRUE">TRUE</SelectItem>
                    <SelectItem value="FALSE">FALSE</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Lock Active</label>
                <Select defaultValue="All Status">
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="All Status">All Status</SelectItem>
                    <SelectItem value="TRUE">TRUE</SelectItem>
                    <SelectItem value="FALSE">FALSE</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Bin Materials Configuration Table */}
          <div className="p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Bin Materials Configuration</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700/30">
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Bin Name</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Material Name</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Material Code</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">HR Active</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Lock Active</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-white">101</td>
                    <td className="px-4 py-3 text-white">Corn</td>
                    <td className="px-4 py-3 text-cyan-400">INM215</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">TRUE</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-red-500/20 text-red-400 rounded">FALSE</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-white">102</td>
                    <td className="px-4 py-3 text-white">Wheat Feed</td>
                    <td className="px-4 py-3 text-cyan-400">INM216</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">TRUE</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">TRUE</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-white">103</td>
                    <td className="px-4 py-3 text-white">Soybean</td>
                    <td className="px-4 py-3 text-cyan-400">INM217</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-red-500/20 text-red-400 rounded">FALSE</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-red-500/20 text-red-400 rounded">FALSE</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-white">104</td>
                    <td className="px-4 py-3 text-white">Barley</td>
                    <td className="px-4 py-3 text-cyan-400">INM218</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">TRUE</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-red-500/20 text-red-400 rounded">FALSE</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-white">105</td>
                    <td className="px-4 py-3 text-white">Rice Meal</td>
                    <td className="px-4 py-3 text-cyan-400">INM219</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">TRUE</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">TRUE</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-white">106</td>
                    <td className="px-4 py-3 text-white">Mixed Feed</td>
                    <td className="px-4 py-3 text-cyan-400">INM220</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-red-500/20 text-red-400 rounded">FALSE</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-red-500/20 text-red-400 rounded">FALSE</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-white">107</td>
                    <td className="px-4 py-3 text-white">Oat Meal</td>
                    <td className="px-4 py-3 text-cyan-400">INM221</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">TRUE</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-red-500/20 text-red-400 rounded">FALSE</span>
                    </td>
                  </tr>
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-white">108</td>
                    <td className="px-4 py-3 text-white">Sunflower Meal</td>
                    <td className="px-4 py-3 text-cyan-400">INM222</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">TRUE</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded">TRUE</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}