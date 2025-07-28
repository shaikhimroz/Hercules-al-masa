import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { Search, Filter, Plus, AlertTriangle, CheckCircle, XCircle, Clock, Edit, Trash2, Package, Settings, MapPin, Play, Pause, Square, RotateCcw, Activity, Factory, Target, Timer, TrendingUp, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiRequest } from '@/lib/queryClient'
import { type Material, type InsertMaterial, type UpdateMaterial, type StorageBin, type InsertStorageBin, type UpdateStorageBin } from '@shared/schema'
import { MaterialForm } from '../../components/water-system/MaterialForm'
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog'
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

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
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null)
  const [activeTab, setActiveTab] = useState('materials')
  const [binSearchTerm, setBinSearchTerm] = useState('')
  const [isCreateBinDialogOpen, setIsCreateBinDialogOpen] = useState(false)
  const [editingBin, setEditingBin] = useState<StorageBin | null>(null)
  
  const { toast } = useToast()
  const queryClient = useQueryClient()

  // Fetch materials
  const { data: materials = [], isLoading } = useQuery({
    queryKey: ['/api/materials'],
  })

  // Create material mutation
  const createMaterial = useMutation({
    mutationFn: (data: InsertMaterial) => apiRequest('/api/materials', 'POST', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/materials'] })
      setIsCreateDialogOpen(false)
      toast({
        title: 'Success',
        description: 'Material created successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to create material',
        variant: 'destructive',
      })
    }
  })

  // Update material mutation
  const updateMaterial = useMutation({
    mutationFn: ({ id, ...data }: UpdateMaterial & { id: number }) => 
      apiRequest(`/api/materials/${id}`, 'PATCH', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/materials'] })
      setEditingMaterial(null)
      toast({
        title: 'Success',
        description: 'Material updated successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to update material',
        variant: 'destructive',
      })
    }
  })

  // Delete material mutation
  const deleteMaterial = useMutation({
    mutationFn: (id: number) => apiRequest(`/api/materials/${id}`, 'DELETE', {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/materials'] })
      toast({
        title: 'Success',
        description: 'Material deleted successfully',
      })
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to delete material',
        variant: 'destructive',
      })
    }
  })

  const filteredMaterials = materials.filter(material => {
    const matchesSearch = material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         material.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'All' || material.type === filterType
    return matchesSearch && matchesFilter
  })

  // Calculate KPIs
  const totalMaterials = materials.length
  const inStockCount = materials.filter(m => m.status === 'In Stock').length
  const lowStockCount = materials.filter(m => m.status === 'Low Stock').length
  const criticalStockCount = materials.filter(m => m.status === 'Critical').length
  const totalValue = materials.reduce((sum, m) => sum + (m.stock * m.cost), 0)

  return (
    <WaterSystemLayout 
      title="Material Management" 
      subtitle="Material inventory, costs, and specifications management"
    >
      <div className="space-y-6">
        
        {/* KPI Cards */}
        <div className="grid grid-cols-6 gap-4">
          <KPICard
            title="TOTAL MATERIALS"
            value={totalMaterials.toString()}
            subtitle="Active Materials"
            icon="activity"
            color="blue"
            chartType="line"
          />
          <KPICard
            title="IN STOCK"
            value={inStockCount.toString()}
            subtitle="Available Items"
            icon="gauge"
            color="green"
            chartType="bar"
          />
          <KPICard
            title="LOW STOCK"
            value={lowStockCount.toString()}
            subtitle="Need Reorder"
            icon="activity"
            color="orange"
            chartType="gauge"
          />
          <KPICard
            title="CRITICAL"
            value={criticalStockCount.toString()}
            subtitle="Urgent Action"
            icon="gauge"
            color="orange"
            chartType="bar"
          />
          <KPICard
            title="TOTAL VALUE"
            value={`$${(totalValue / 1000).toFixed(1)}K`}
            subtitle="Inventory Worth"
            icon="activity"
            color="purple"
            chartType="line"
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

        {/* Tabbed Interface */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-slate-800/50">
            <TabsTrigger value="materials" className="flex items-center gap-2">
              <Package className="h-4 w-4" />
              Material Inventory
            </TabsTrigger>
            <TabsTrigger value="bins" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Bin Configuration
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Production Orders
            </TabsTrigger>
          </TabsList>

          <TabsContent value="materials" className="mt-6">
            {/* Material Management Table */}
            <div className="bg-slate-950/50 border border-slate-700/30 rounded-lg backdrop-blur-sm">
          
          {/* Table Header */}
          <div className="p-6 border-b border-slate-700/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white">Material Inventory</h3>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Material
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl bg-slate-900 border-slate-700">
                  <DialogHeader>
                    <DialogTitle className="text-white">Add New Material</DialogTitle>
                  </DialogHeader>
                  <MaterialForm
                    onSubmit={(data: InsertMaterial) => createMaterial.mutate(data)}
                    onCancel={() => setIsCreateDialogOpen(false)}
                    isLoading={createMaterial.isPending}
                  />
                </DialogContent>
              </Dialog>
            </div>
            
            {/* Search and Filters */}
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search materials by name or code..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 bg-slate-800/50 border border-slate-600 rounded-md text-white"
              >
                <option value="All">All Types</option>
                <option value="Raw Material">Raw Material</option>
                <option value="Treated Material">Treated Material</option>
                <option value="Finished Product">Finished Product</option>
              </select>
            </div>
          </div>
          
          {/* Table Content */}
          {isLoading ? (
            <div className="p-8 text-center text-slate-400">Loading materials...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 border-b border-slate-700/30">
                    <th className="text-left p-4 text-sm font-medium text-cyan-300">Material</th>
                    <th className="text-left p-4 text-sm font-medium text-cyan-300">Code</th>
                    <th className="text-left p-4 text-sm font-medium text-cyan-300">Type</th>
                    <th className="text-left p-4 text-sm font-medium text-cyan-300">Stock</th>
                    <th className="text-left p-4 text-sm font-medium text-cyan-300">Unit</th>
                    <th className="text-left p-4 text-sm font-medium text-cyan-300">Cost/Unit</th>
                    <th className="text-left p-4 text-sm font-medium text-cyan-300">Status</th>
                    <th className="text-left p-4 text-sm font-medium text-cyan-300">Supplier</th>
                    <th className="text-left p-4 text-sm font-medium text-cyan-300">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredMaterials.map((material, index) => (
                    <tr key={material.id} className={`border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors ${index % 2 === 0 ? 'bg-slate-900/20' : 'bg-slate-800/20'}`}>
                      <td className="p-4">
                        <div className="font-medium text-white">{material.name}</div>
                        <div className="text-xs text-slate-400">{material.description}</div>
                      </td>
                      <td className="p-4 text-slate-300 font-mono">{material.code}</td>
                      <td className="p-4 text-slate-300">{material.type}</td>
                      <td className="p-4">
                        <div className="font-medium text-white">{material.stock.toLocaleString()}</div>
                        {material.stock < material.reorderLevel && (
                          <div className="text-xs text-orange-400">Below reorder level</div>
                        )}
                      </td>
                      <td className="p-4 text-slate-300">{material.unit}</td>
                      <td className="p-4 text-slate-300">${material.cost.toFixed(2)}</td>
                      <td className="p-4">
                        <div className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(material.status)}`}>
                          {getStatusIcon(material.status)}
                          <span className="ml-1">{material.status}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-300">{material.supplier || 'N/A'}</td>
                      <td className="p-4">
                        <div className="flex items-center space-x-2">
                          <Dialog open={editingMaterial?.id === material.id} onOpenChange={(open) => !open && setEditingMaterial(null)}>
                            <DialogTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm" 
                                className="text-cyan-400 hover:bg-cyan-400/10"
                                onClick={() => setEditingMaterial(material)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl bg-slate-900 border-slate-700">
                              <DialogHeader>
                                <DialogTitle className="text-white">Edit Material</DialogTitle>
                              </DialogHeader>
                              <MaterialForm
                                material={material}
                                onSubmit={(data: InsertMaterial) => updateMaterial.mutate({ id: material.id, ...data })}
                                onCancel={() => setEditingMaterial(null)}
                                isLoading={updateMaterial.isPending}
                              />
                            </DialogContent>
                          </Dialog>
                          
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-red-400 hover:bg-red-400/10">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent className="bg-slate-900 border-slate-700">
                              <AlertDialogHeader>
                                <AlertDialogTitle className="text-white">Delete Material</AlertDialogTitle>
                                <AlertDialogDescription className="text-slate-300">
                                  Are you sure you want to delete "{material.name}"? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel className="bg-slate-800 text-white border-slate-600">Cancel</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => deleteMaterial.mutate(material.id)}
                                  className="bg-red-600 hover:bg-red-700"
                                  disabled={deleteMaterial.isPending}
                                >
                                  {deleteMaterial.isPending ? 'Deleting...' : 'Delete'}
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                    </td>
                  </tr>
                ))}
                {filteredMaterials.length === 0 && (
                  <tr>
                    <td colSpan={9} className="p-8 text-center text-slate-400">
                      No materials found matching your criteria
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          )}
            </div>
          </TabsContent>

          <TabsContent value="bins" className="mt-6">
            {/* Bin Configuration Interface */}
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
          </TabsContent>

          <TabsContent value="orders" className="mt-6">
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
          </TabsContent>
        </Tabs>
      </div>
    </WaterSystemLayout>
  )
}