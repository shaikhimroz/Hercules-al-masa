import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { Search, Filter, Play, Pause, Square, RotateCcw, Activity, Factory, Target, Timer, TrendingUp, Zap, AlertTriangle, CheckCircle, Clock, BookOpen, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useToast } from '@/hooks/use-toast'
import { apiRequest } from '@/lib/queryClient'

// Production Line interface
interface ProductionLine {
  id: number;
  name: string;
  zone: string;
  status: 'idle' | 'running' | 'paused' | 'maintenance' | 'offline';
  currentRecipe?: {
    id: number;
    name: string;
    code: string;
    batchSize: number;
    duration: number;
    ingredients: number;
  };
  currentOrder?: {
    id: number;
    orderNumber: string;
    progress: number;
    startTime: string;
    estimatedCompletion: string;
    targetQuantity: number;
    currentQuantity: number;
  };
  efficiency: number;
  uptime: number;
  lastMaintenance: string;
}

// Mock data for production lines with recipes
const productionLines: ProductionLine[] = [
  {
    id: 1,
    name: 'Production Line A',
    zone: 'Manufacturing Zone 1',
    status: 'running',
    currentRecipe: {
      id: 1,
      name: 'Premium Widget Mix',
      code: 'RCP-001',
      batchSize: 5000,
      duration: 120,
      ingredients: 8
    },
    currentOrder: {
      id: 101,
      orderNumber: 'PO-2025-001',
      progress: 65,
      startTime: '2025-07-29T07:30:00Z',
      estimatedCompletion: '2025-07-29T11:30:00Z',
      targetQuantity: 5000,
      currentQuantity: 3250
    },
    efficiency: 94,
    uptime: 98.5,
    lastMaintenance: '2025-07-20'
  },
  {
    id: 2,
    name: 'Production Line B',
    zone: 'Manufacturing Zone 2',
    status: 'running',
    currentRecipe: {
      id: 2,
      name: 'Standard Component Mix',
      code: 'RCP-002',
      batchSize: 8000,
      duration: 180,
      ingredients: 12
    },
    currentOrder: {
      id: 102,
      orderNumber: 'PO-2025-002',
      progress: 35,
      startTime: '2025-07-29T06:00:00Z',
      estimatedCompletion: '2025-07-29T12:00:00Z',
      targetQuantity: 8000,
      currentQuantity: 2800
    },
    efficiency: 89,
    uptime: 96.2,
    lastMaintenance: '2025-07-18'
  },
  {
    id: 3,
    name: 'Production Line C',
    zone: 'Manufacturing Zone 3',
    status: 'paused',
    currentRecipe: {
      id: 3,
      name: 'Specialty Blend Alpha',
      code: 'RCP-003',
      batchSize: 3000,
      duration: 90,
      ingredients: 6
    },
    currentOrder: {
      id: 103,
      orderNumber: 'PO-2025-003',
      progress: 78,
      startTime: '2025-07-29T08:15:00Z',
      estimatedCompletion: '2025-07-29T10:45:00Z',
      targetQuantity: 3000,
      currentQuantity: 2340
    },
    efficiency: 92,
    uptime: 94.8,
    lastMaintenance: '2025-07-22'
  },
  {
    id: 4,
    name: 'Production Line D',
    zone: 'Manufacturing Zone 4',
    status: 'idle',
    efficiency: 91,
    uptime: 97.1,
    lastMaintenance: '2025-07-25'
  },
  {
    id: 5,
    name: 'Production Line E',
    zone: 'Manufacturing Zone 5',
    status: 'maintenance',
    efficiency: 88,
    uptime: 92.3,
    lastMaintenance: '2025-07-29'
  }
];

// Available recipes for assignment
const availableRecipes = [
  { id: 1, name: 'Premium Widget Mix', code: 'RCP-001', batchSize: 5000, duration: 120, ingredients: 8, category: 'Widget' },
  { id: 2, name: 'Standard Component Mix', code: 'RCP-002', batchSize: 8000, duration: 180, ingredients: 12, category: 'Component' },
  { id: 3, name: 'Specialty Blend Alpha', code: 'RCP-003', batchSize: 3000, duration: 90, ingredients: 6, category: 'Specialty' },
  { id: 4, name: 'Economy Grade Basic', code: 'RCP-004', batchSize: 10000, duration: 240, ingredients: 5, category: 'Basic' },
  { id: 5, name: 'High-Performance Pro', code: 'RCP-005', batchSize: 2000, duration: 60, ingredients: 15, category: 'Pro' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'running':
      return 'text-green-400 bg-green-500/10 border-green-500/20'
    case 'paused':
      return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
    case 'idle':
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
    case 'maintenance':
      return 'text-orange-400 bg-orange-500/10 border-orange-500/20'
    case 'offline':
      return 'text-red-400 bg-red-500/10 border-red-500/20'
    default:
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'running':
      return <Play className="h-4 w-4" />
    case 'paused':
      return <Pause className="h-4 w-4" />
    case 'idle':
      return <Clock className="h-4 w-4" />
    case 'maintenance':
      return <Settings className="h-4 w-4" />
    case 'offline':
      return <AlertTriangle className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

export default function Production() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterZone, setFilterZone] = useState('All')
  const [selectedLine, setSelectedLine] = useState<ProductionLine | null>(null)
  const [showRecipeDialog, setShowRecipeDialog] = useState(false)

  const { toast } = useToast()

  // Filter production lines
  const filteredLines = productionLines.filter(line => {
    const matchesSearch = line.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         line.zone.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'All' || line.status === filterStatus
    const matchesZone = filterZone === 'All' || line.zone === filterZone
    return matchesSearch && matchesStatus && matchesZone
  })

  // Calculate KPIs
  const activeLines = productionLines.filter(l => l.status === 'running').length
  const totalLines = productionLines.length
  const avgEfficiency = Math.round(productionLines.reduce((sum, l) => sum + l.efficiency, 0) / totalLines)
  const avgUptime = Math.round(productionLines.reduce((sum, l) => sum + l.uptime, 0) / totalLines * 10) / 10
  const currentProduction = productionLines
    .filter(l => l.currentOrder)
    .reduce((sum, l) => sum + (l.currentOrder?.currentQuantity || 0), 0)
  const maintenanceNeeded = productionLines.filter(l => l.status === 'maintenance').length

  // Control functions
  const handleStart = (lineId: number) => {
    toast({
      title: "Production Started",
      description: `Production line ${lineId} started successfully`,
    })
  }

  const handlePause = (lineId: number) => {
    toast({
      title: "Production Paused",
      description: `Production line ${lineId} paused`,
    })
  }

  const handleStop = (lineId: number) => {
    toast({
      title: "Production Stopped",
      description: `Production line ${lineId} stopped`,
    })
  }

  const handleAssignRecipe = (lineId: number, recipeId: number) => {
    const recipe = availableRecipes.find(r => r.id === recipeId)
    toast({
      title: "Recipe Assigned",
      description: `Recipe "${recipe?.name}" assigned to line ${lineId}`,
    })
    setShowRecipeDialog(false)
  }

  return (
    <WaterSystemLayout title="Production Control Center" subtitle="Recipe-based manufacturing line management">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <KPICard
          title="Active Lines"
          value={activeLines.toString()}
          icon="activity"
          trend={2}
          color="green"
        />
        <KPICard
          title="Total Lines"
          value={totalLines.toString()}
          icon="gauge"
          trend={0}
          color="blue"
        />
        <KPICard
          title="Avg Efficiency"
          value={`${avgEfficiency}%`}
          icon="gauge"
          trend={1}
          color="cyan"
        />
        <KPICard
          title="Avg Uptime"
          value={`${avgUptime}%`}
          icon="activity"
          trend={0}
          color="purple"
        />
        <KPICard
          title="Current Output"
          value={`${(currentProduction / 1000).toFixed(1)}K`}
          icon="package"
          trend={3}
          color="yellow"
        />
        <KPICard
          title="Maintenance"
          value={maintenanceNeeded.toString()}
          icon="signal"
          trend={-1}
          color="orange"
        />
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
        <div className="flex items-center gap-4 flex-1">
          <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg px-3 py-2 min-w-0 flex-1 max-w-md">
            <Search className="h-4 w-4 text-slate-400 shrink-0" />
            <Input
              placeholder="Search production lines..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border-0 bg-transparent placeholder-slate-500 text-white focus-visible:ring-0 focus-visible:ring-offset-0"
            />
          </div>
          
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40 bg-slate-800/50 border-slate-700/50 text-white">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              <SelectItem value="All">All Status</SelectItem>
              <SelectItem value="running">Running</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="idle">Idle</SelectItem>
              <SelectItem value="maintenance">Maintenance</SelectItem>
              <SelectItem value="offline">Offline</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterZone} onValueChange={setFilterZone}>
            <SelectTrigger className="w-48 bg-slate-800/50 border-slate-700/50 text-white">
              <SelectValue placeholder="Zone" />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-700">
              <SelectItem value="All">All Zones</SelectItem>
              <SelectItem value="Manufacturing Zone 1">Zone 1</SelectItem>
              <SelectItem value="Manufacturing Zone 2">Zone 2</SelectItem>
              <SelectItem value="Manufacturing Zone 3">Zone 3</SelectItem>
              <SelectItem value="Manufacturing Zone 4">Zone 4</SelectItem>
              <SelectItem value="Manufacturing Zone 5">Zone 5</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Production Lines Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredLines.map((line) => (
          <div key={line.id} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-lg p-6 hover:bg-slate-800/70 transition-all duration-200 hover:border-cyan-500/30">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
                  <Factory className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{line.name}</h3>
                  <p className="text-sm text-slate-400">{line.zone}</p>
                </div>
              </div>
              <Badge className={`text-xs ${getStatusColor(line.status)} border flex items-center gap-1`}>
                {getStatusIcon(line.status)}
                {line.status.toUpperCase()}
              </Badge>
            </div>

            {/* Current Recipe/Order Info */}
            {line.currentRecipe && line.currentOrder ? (
              <div className="space-y-4 mb-4">
                <div className="bg-slate-900/50 p-3 rounded border border-slate-600/50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-cyan-400" />
                      <span className="text-sm font-medium text-white">Active Recipe</span>
                    </div>
                    <Badge className="text-xs text-cyan-400 bg-cyan-500/10 border-cyan-500/20">
                      {line.currentRecipe.code}
                    </Badge>
                  </div>
                  <div className="text-sm text-slate-300">{line.currentRecipe.name}</div>
                  <div className="grid grid-cols-3 gap-2 mt-2 text-xs text-slate-400">
                    <div>Batch: {line.currentRecipe.batchSize.toLocaleString()} kg</div>
                    <div>Duration: {line.currentRecipe.duration} min</div>
                    <div>Ingredients: {line.currentRecipe.ingredients}</div>
                  </div>
                </div>

                <div className="bg-slate-900/50 p-3 rounded border border-slate-600/50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-green-400" />
                      <span className="text-sm font-medium text-white">Production Progress</span>
                    </div>
                    <span className="text-xs text-green-400 font-medium">{line.currentOrder.progress}%</span>
                  </div>
                  <Progress value={line.currentOrder.progress} className="mb-2" />
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                    <div>Target: {line.currentOrder.targetQuantity.toLocaleString()} kg</div>
                    <div>Current: {line.currentOrder.currentQuantity.toLocaleString()} kg</div>
                    <div>Started: {new Date(line.currentOrder.startTime).toLocaleTimeString()}</div>
                    <div>ETA: {new Date(line.currentOrder.estimatedCompletion).toLocaleTimeString()}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900/50 p-4 rounded border border-slate-600/50 mb-4 text-center">
                <Clock className="h-8 w-8 text-slate-500 mx-auto mb-2" />
                <p className="text-sm text-slate-400 mb-2">No active recipe assigned</p>
                <Dialog open={showRecipeDialog} onOpenChange={setShowRecipeDialog}>
                  <DialogTrigger asChild>
                    <Button 
                      size="sm" 
                      className="bg-cyan-600 hover:bg-cyan-700 text-white"
                      onClick={() => setSelectedLine(line)}
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      Assign Recipe
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Assign Recipe to {selectedLine?.name}</DialogTitle>
                    </DialogHeader>
                    <div className="grid grid-cols-1 gap-4 max-h-96 overflow-y-auto">
                      {availableRecipes.map((recipe) => (
                        <div key={recipe.id} className="bg-slate-800/50 p-4 rounded border border-slate-600/50 hover:border-cyan-500/30 cursor-pointer transition-colors"
                             onClick={() => handleAssignRecipe(selectedLine?.id || 0, recipe.id)}>
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium text-white">{recipe.name}</h4>
                            <Badge className="text-xs text-blue-400 bg-blue-500/10 border-blue-500/20">
                              {recipe.code}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-4 gap-2 text-xs text-slate-400">
                            <div>Category: {recipe.category}</div>
                            <div>Batch: {recipe.batchSize.toLocaleString()} kg</div>
                            <div>Duration: {recipe.duration} min</div>
                            <div>Ingredients: {recipe.ingredients}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}

            {/* Line Performance */}
            <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
              <div>
                <span className="text-slate-400">Efficiency</span>
                <div className="text-white font-medium">{line.efficiency}%</div>
              </div>
              <div>
                <span className="text-slate-400">Uptime</span>
                <div className="text-white font-medium">{line.uptime}%</div>
              </div>
              <div>
                <span className="text-slate-400">Last Maintenance</span>
                <div className="text-white font-medium">{new Date(line.lastMaintenance).toLocaleDateString()}</div>
              </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center gap-2">
              {line.status === 'running' ? (
                <>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="bg-yellow-600/20 border-yellow-500 text-yellow-400 hover:bg-yellow-600/30"
                    onClick={() => handlePause(line.id)}
                  >
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="bg-red-600/20 border-red-500 text-red-400 hover:bg-red-600/30"
                    onClick={() => handleStop(line.id)}
                  >
                    <Square className="h-4 w-4 mr-2" />
                    Stop
                  </Button>
                </>
              ) : line.status === 'paused' ? (
                <>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="bg-green-600/20 border-green-500 text-green-400 hover:bg-green-600/30"
                    onClick={() => handleStart(line.id)}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Resume
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="bg-red-600/20 border-red-500 text-red-400 hover:bg-red-600/30"
                    onClick={() => handleStop(line.id)}
                  >
                    <Square className="h-4 w-4 mr-2" />
                    Stop
                  </Button>
                </>
              ) : line.status === 'idle' && line.currentRecipe ? (
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="bg-green-600/20 border-green-500 text-green-400 hover:bg-green-600/30"
                  onClick={() => handleStart(line.id)}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Production
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </WaterSystemLayout>
  )
}