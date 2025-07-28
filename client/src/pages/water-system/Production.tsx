import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { Search, Filter, Plus, Play, Pause, Square, RotateCcw, Activity, Factory, Target, Timer, TrendingUp, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function Production() {
  return (
    <WaterSystemLayout 
      title="Production Orders" 
      subtitle="Production line control center and order management"
    >
      <div className="space-y-6">
        
        {/* Production KPI Cards */}
        <div className="grid grid-cols-6 gap-4">
          <KPICard
            title="ACTIVE LINES"
            value="3"
            subtitle="Running"
            icon="activity"
            color="green"
            chartType="gauge"
          />
          <KPICard
            title="ORDERS QUEUE"
            value="8"
            subtitle="Pending"
            icon="gauge"
            color="orange"
            chartType="bar"
          />
          <KPICard
            title="TOTAL OUTPUT"
            value="2.4K"
            subtitle="kg/hour"
            icon="activity"
            color="blue"
            chartType="line"
          />
          <KPICard
            title="EFFICIENCY"
            value="94%"
            subtitle="Overall"
            icon="gauge"
            color="purple"
            chartType="gauge"
          />
          <KPICard
            title="COMPLETED"
            value="12"
            subtitle="Today"
            icon="activity"
            color="green"
            chartType="circle"
          />
          <KPICard
            title="UTILIZATION"
            value="87%"
            subtitle="Line Usage"
            icon="gauge"
            color="cyan"
            chartType="line"
          />
        </div>

        {/* Production Orders Management */}
        <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg backdrop-blur-sm">
          {/* Orders Control Header */}
          <div className="p-6 border-b border-slate-700/30">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                <Factory className="h-6 w-6 text-cyan-400" />
                Production Line Control Center
              </h3>
              <div className="flex items-center gap-3">
                <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white">
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Order
                </Button>
                <Button variant="outline" className="bg-slate-800/50 border-slate-600 text-white hover:bg-slate-700">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Refresh All Lines
                </Button>
              </div>
            </div>

            {/* Production Lines Overview */}
            <div className="grid grid-cols-4 gap-4 mb-6">
              <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-600/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-300">Active Lines</span>
                  <Activity className="h-4 w-4 text-green-400" />
                </div>
                <div className="text-2xl font-bold text-white">3</div>
                <div className="text-xs text-green-400">Running</div>
              </div>
              <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-600/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-300">Orders Queue</span>
                  <Target className="h-4 w-4 text-orange-400" />
                </div>
                <div className="text-2xl font-bold text-white">8</div>
                <div className="text-xs text-orange-400">Pending</div>
              </div>
              <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-600/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-300">Total Output</span>
                  <TrendingUp className="h-4 w-4 text-blue-400" />
                </div>
                <div className="text-2xl font-bold text-white">2.4K</div>
                <div className="text-xs text-blue-400">kg/hour</div>
              </div>
              <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-600/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-300">Efficiency</span>
                  <Zap className="h-4 w-4 text-purple-400" />
                </div>
                <div className="text-2xl font-bold text-white">94%</div>
                <div className="text-xs text-purple-400">Overall</div>
              </div>
            </div>

            {/* Order Filters */}
            <div className="grid grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Line Filter</label>
                <Select defaultValue="all-lines">
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="all-lines">All Lines</SelectItem>
                    <SelectItem value="line-1">Production Line 1</SelectItem>
                    <SelectItem value="line-2">Production Line 2</SelectItem>
                    <SelectItem value="line-3">Production Line 3</SelectItem>
                    <SelectItem value="line-4">Production Line 4</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Status Filter</label>
                <Select defaultValue="all-status">
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="all-status">All Status</SelectItem>
                    <SelectItem value="running">Running</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                    <SelectItem value="queued">Queued</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="stopped">Stopped</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Product Type</label>
                <Select defaultValue="all-products">
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="all-products">All Products</SelectItem>
                    <SelectItem value="feed-mix-a">Feed Mix A</SelectItem>
                    <SelectItem value="feed-mix-b">Feed Mix B</SelectItem>
                    <SelectItem value="protein-blend">Protein Blend</SelectItem>
                    <SelectItem value="grain-meal">Grain Meal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Priority</label>
                <Select defaultValue="all-priority">
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="all-priority">All Priority</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Search Orders</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Order ID, Product..."
                    className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Production Orders Table */}
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700/30">
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Order ID</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Production Line</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Product</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Target Qty</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Progress</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Status</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Priority</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Controls</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Active Orders */}
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-cyan-400 font-mono">ORD-2025-001</td>
                    <td className="px-4 py-3 text-white">Production Line 1</td>
                    <td className="px-4 py-3 text-white">Feed Mix A</td>
                    <td className="px-4 py-3 text-white">5,000 kg</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-700 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                        </div>
                        <span className="text-sm text-white w-12">65%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded flex items-center gap-1 w-fit">
                        <Play className="h-3 w-3" />
                        RUNNING
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-red-500/20 text-red-400 rounded">URGENT</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-orange-600/20 border-orange-500 hover:bg-orange-600/30">
                          <Pause className="h-3 w-3 text-orange-400" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-red-600/20 border-red-500 hover:bg-red-600/30">
                          <Square className="h-3 w-3 text-red-400" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                  
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-cyan-400 font-mono">ORD-2025-002</td>
                    <td className="px-4 py-3 text-white">Production Line 2</td>
                    <td className="px-4 py-3 text-white">Protein Blend</td>
                    <td className="px-4 py-3 text-white">3,200 kg</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-700 rounded-full h-2">
                          <div className="bg-orange-500 h-2 rounded-full" style={{ width: '0%' }}></div>
                        </div>
                        <span className="text-sm text-slate-400 w-12">0%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-orange-500/20 text-orange-400 rounded flex items-center gap-1 w-fit">
                        <Pause className="h-3 w-3" />
                        PAUSED
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-orange-500/20 text-orange-400 rounded">HIGH</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-green-600/20 border-green-500 hover:bg-green-600/30">
                          <Play className="h-3 w-3 text-green-400" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-red-600/20 border-red-500 hover:bg-red-600/30">
                          <Square className="h-3 w-3 text-red-400" />
                        </Button>
                      </div>
                    </td>
                  </tr>

                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-cyan-400 font-mono">ORD-2025-003</td>
                    <td className="px-4 py-3 text-white">Production Line 3</td>
                    <td className="px-4 py-3 text-white">Grain Meal</td>
                    <td className="px-4 py-3 text-white">8,000 kg</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-700 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: '42%' }}></div>
                        </div>
                        <span className="text-sm text-white w-12">42%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded flex items-center gap-1 w-fit">
                        <Play className="h-3 w-3" />
                        RUNNING
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-blue-500/20 text-blue-400 rounded">NORMAL</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-orange-600/20 border-orange-500 hover:bg-orange-600/30">
                          <Pause className="h-3 w-3 text-orange-400" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-red-600/20 border-red-500 hover:bg-red-600/30">
                          <Square className="h-3 w-3 text-red-400" />
                        </Button>
                      </div>
                    </td>
                  </tr>

                  {/* Queued Orders */}
                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-cyan-400 font-mono">ORD-2025-004</td>
                    <td className="px-4 py-3 text-slate-400">Production Line 1</td>
                    <td className="px-4 py-3 text-white">Feed Mix B</td>
                    <td className="px-4 py-3 text-white">4,500 kg</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-700 rounded-full h-2">
                          <div className="bg-slate-600 h-2 rounded-full" style={{ width: '0%' }}></div>
                        </div>
                        <span className="text-sm text-slate-400 w-12">0%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-slate-500/20 text-slate-400 rounded flex items-center gap-1 w-fit">
                        <Timer className="h-3 w-3" />
                        QUEUED
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-orange-500/20 text-orange-400 rounded">HIGH</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-green-600/20 border-green-500 hover:bg-green-600/30">
                          <Play className="h-3 w-3 text-green-400" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-red-600/20 border-red-500 hover:bg-red-600/30">
                          <Square className="h-3 w-3 text-red-400" />
                        </Button>
                      </div>
                    </td>
                  </tr>

                  <tr className="border-b border-slate-700/30 hover:bg-slate-800/30">
                    <td className="px-4 py-3 text-cyan-400 font-mono">ORD-2025-005</td>
                    <td className="px-4 py-3 text-slate-400">Production Line 2</td>
                    <td className="px-4 py-3 text-white">Feed Mix A</td>
                    <td className="px-4 py-3 text-white">6,200 kg</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-slate-700 rounded-full h-2">
                          <div className="bg-slate-600 h-2 rounded-full" style={{ width: '0%' }}></div>
                        </div>
                        <span className="text-sm text-slate-400 w-12">0%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-slate-500/20 text-slate-400 rounded flex items-center gap-1 w-fit">
                        <Timer className="h-3 w-3" />
                        QUEUED
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-1 text-xs font-medium bg-blue-500/20 text-blue-400 rounded">NORMAL</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-green-600/20 border-green-500 hover:bg-green-600/30">
                          <Play className="h-3 w-3 text-green-400" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 w-7 p-0 bg-red-600/20 border-red-500 hover:bg-red-600/30">
                          <Square className="h-3 w-3 text-red-400" />
                        </Button>
                      </div>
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