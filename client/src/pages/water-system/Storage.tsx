import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus, Search, Filter, Edit2, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useToast } from '@/hooks/use-toast'
import { apiRequest } from '@/lib/queryClient'
import { StorageTankForm } from '@/components/water-system/StorageTankForm'
import { BinMaterialForm } from '@/components/water-system/BinMaterialForm'
import type { StorageTank, InsertStorageTank, BinMaterial, InsertBinMaterial } from '@shared/schema'

export function Storage() {
  const [activeTab, setActiveTab] = useState<'tanks' | 'bins'>('tanks')
  const [searchTerm, setSearchTerm] = useState('')
  const [showTankForm, setShowTankForm] = useState(false)
  const [showBinForm, setShowBinForm] = useState(false)
  const [editingTank, setEditingTank] = useState<StorageTank | null>(null)
  const [editingBin, setEditingBin] = useState<BinMaterial | null>(null)
  
  const queryClient = useQueryClient()
  const { toast } = useToast()

  // Storage Tanks Queries
  const { data: storageTanks = [], isLoading: loadingTanks } = useQuery<StorageTank[]>({
    queryKey: ['/api/storage-tanks'],
    enabled: activeTab === 'tanks',
  })

  // Bin Materials Queries
  const { data: binMaterials = [], isLoading: loadingBins } = useQuery<BinMaterial[]>({
    queryKey: ['/api/bin-materials'],
    enabled: activeTab === 'bins',
  })

  // Storage Tank Mutations
  const createTankMutation = useMutation({
    mutationFn: (data: InsertStorageTank) => apiRequest('/api/storage-tanks', { method: 'POST', body: data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/storage-tanks'] })
      setShowTankForm(false)
      setEditingTank(null)
      toast({ title: 'Storage tank created successfully' })
    },
    onError: () => {
      toast({ title: 'Failed to create storage tank', variant: 'destructive' })
    }
  })

  const updateTankMutation = useMutation({
    mutationFn: ({ id, data }: { id: number, data: Partial<InsertStorageTank> }) => 
      apiRequest(`/api/storage-tanks/${id}`, { method: 'PATCH', body: data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/storage-tanks'] })
      setShowTankForm(false)
      setEditingTank(null)
      toast({ title: 'Storage tank updated successfully' })
    },
    onError: () => {
      toast({ title: 'Failed to update storage tank', variant: 'destructive' })
    }
  })

  const deleteTankMutation = useMutation({
    mutationFn: (id: number) => apiRequest(`/api/storage-tanks/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/storage-tanks'] })
      toast({ title: 'Storage tank deleted successfully' })
    },
    onError: () => {
      toast({ title: 'Failed to delete storage tank', variant: 'destructive' })
    }
  })

  // Bin Material Mutations
  const createBinMutation = useMutation({
    mutationFn: (data: InsertBinMaterial) => apiRequest('/api/bin-materials', { method: 'POST', body: data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bin-materials'] })
      setShowBinForm(false)
      setEditingBin(null)
      toast({ title: 'Bin material created successfully' })
    },
    onError: () => {
      toast({ title: 'Failed to create bin material', variant: 'destructive' })
    }
  })

  const updateBinMutation = useMutation({
    mutationFn: ({ id, data }: { id: number, data: Partial<InsertBinMaterial> }) => 
      apiRequest(`/api/bin-materials/${id}`, { method: 'PATCH', body: data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bin-materials'] })
      setShowBinForm(false)
      setEditingBin(null)
      toast({ title: 'Bin material updated successfully' })
    },
    onError: () => {
      toast({ title: 'Failed to update bin material', variant: 'destructive' })
    }
  })

  const deleteBinMutation = useMutation({
    mutationFn: (id: number) => apiRequest(`/api/bin-materials/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bin-materials'] })
      toast({ title: 'Bin material deleted successfully' })
    },
    onError: () => {
      toast({ title: 'Failed to delete bin material', variant: 'destructive' })
    }
  })

  // Filter data based on search term
  const filteredTanks = storageTanks.filter(tank =>
    tank.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tank.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tank.tankId.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredBins = binMaterials.filter(bin =>
    bin.binName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bin.materialName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bin.materialCode.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Event handlers
  const handleTankFormSubmit = (data: InsertStorageTank) => {
    if (editingTank) {
      updateTankMutation.mutate({ id: editingTank.id, data })
    } else {
      createTankMutation.mutate(data)
    }
  }

  const handleBinFormSubmit = (data: InsertBinMaterial) => {
    if (editingBin) {
      updateBinMutation.mutate({ id: editingBin.id, data })
    } else {
      createBinMutation.mutate(data)
    }
  }

  const handleDeleteTank = (id: number) => {
    if (confirm('Are you sure you want to delete this storage tank?')) {
      deleteTankMutation.mutate(id)
    }
  }

  const handleDeleteBin = (id: number) => {
    if (confirm('Are you sure you want to delete this bin material?')) {
      deleteBinMutation.mutate(id)
    }
  }

  // Utility functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Online': return 'text-green-400'
      case 'Warning': return 'text-yellow-400'
      case 'Offline': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 80) return 'bg-green-600'
    if (utilization >= 60) return 'bg-yellow-600'
    if (utilization >= 40) return 'bg-orange-600'
    return 'bg-red-600'
  }

  const isLoading = loadingTanks || loadingBins || createTankMutation.isPending || 
    updateTankMutation.isPending || deleteTankMutation.isPending || 
    createBinMutation.isPending || updateBinMutation.isPending || deleteBinMutation.isPending

  return (
    <div className="min-h-screen bg-black text-white relative">
      {/* Video Background */}
      <div className="fixed inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          className="w-full h-full object-cover opacity-30"
        >
          <source src="/attached_assets/20250725_1923_Futuristic Neon Serenity_simple_compose_01k112wfdvfd5v7jndrbpsca92_1753707277024.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">
            Storage Management
          </h1>
          <p className="text-slate-400">Monitor and manage storage tanks and bin materials</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-slate-800/50 p-1 rounded-lg mb-6 w-fit">
          <button
            onClick={() => setActiveTab('tanks')}
            className={`px-6 py-2 rounded-md font-medium transition-all ${
              activeTab === 'tanks'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            Storage Tanks
          </button>
          <button
            onClick={() => setActiveTab('bins')}
            className={`px-6 py-2 rounded-md font-medium transition-all ${
              activeTab === 'bins'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
            }`}
          >
            Bin Materials
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400"
            />
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm"
              className="border-slate-600 text-slate-300 hover:bg-slate-800"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Dialog open={activeTab === 'tanks' ? showTankForm : showBinForm} onOpenChange={activeTab === 'tanks' ? setShowTankForm : setShowBinForm}>
              <DialogTrigger asChild>
                <Button 
                  size="sm"
                  className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add {activeTab === 'tanks' ? 'Tank' : 'Bin Material'}
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-2xl">
                <DialogHeader>
                  <DialogTitle>
                    {activeTab === 'tanks' 
                      ? (editingTank ? 'Edit Storage Tank' : 'Add New Storage Tank')
                      : (editingBin ? 'Edit Bin Material' : 'Add New Bin Material')
                    }
                  </DialogTitle>
                </DialogHeader>
                {activeTab === 'tanks' ? (
                  <StorageTankForm
                    tank={editingTank}
                    onSubmit={handleTankFormSubmit}
                    onCancel={() => {
                      setShowTankForm(false)
                      setEditingTank(null)
                    }}
                    isLoading={isLoading}
                  />
                ) : (
                  <BinMaterialForm
                    binMaterial={editingBin}
                    onSubmit={handleBinFormSubmit}
                    onCancel={() => {
                      setShowBinForm(false)
                      setEditingBin(null)
                    }}
                    isLoading={isLoading}
                  />
                )}
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400"></div>
          </div>
        )}

        {/* Storage Tanks */}
        {activeTab === 'tanks' && !isLoading && (
          <div className="grid gap-6">
            {filteredTanks.map((tank) => (
              <Card key={tank.id} className="bg-slate-900/80 border-slate-700 hover:border-cyan-600/50 transition-all duration-300 group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                        {tank.name} ({tank.tankId})
                      </CardTitle>
                      <p className="text-sm text-slate-400">{tank.material} • {tank.location}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm font-medium ${getStatusColor(tank.status)}`}>
                        {tank.status}
                      </span>
                      <div className="flex space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setEditingTank(tank)
                            setShowTankForm(true)
                          }}
                          className="text-slate-400 hover:text-cyan-400 hover:bg-slate-800"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteTank(tank.id)}
                          className="text-slate-400 hover:text-red-400 hover:bg-slate-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Capacity</p>
                      <p className="text-sm font-medium text-white">{tank.capacity}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Current</p>
                      <p className="text-sm font-medium text-white">{tank.current}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Temperature</p>
                      <p className="text-sm font-medium text-white">{tank.temperature}°C</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Humidity</p>
                      <p className="text-sm font-medium text-white">{tank.humidity}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Utilization</p>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 bg-slate-700 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${getUtilizationColor(tank.utilization)}`}
                            style={{ width: `${tank.utilization}%` }}
                          ></div>
                        </div>
                        <span className="text-sm font-medium text-white">{tank.utilization}%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredTanks.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-400">No storage tanks found</p>
              </div>
            )}
          </div>
        )}

        {/* Bin Materials */}
        {activeTab === 'bins' && !isLoading && (
          <div className="grid gap-4">
            {filteredBins.map((bin) => (
              <Card key={bin.id} className="bg-slate-900/80 border-slate-700 hover:border-cyan-600/50 transition-all duration-300 group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                        Bin {bin.binName}
                      </CardTitle>
                      <p className="text-sm text-slate-400">{bin.materialName} • Code: {bin.materialCode}</p>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditingBin(bin)
                          setShowBinForm(true)
                        }}
                        className="text-slate-400 hover:text-cyan-400 hover:bg-slate-800"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteBin(bin.id)}
                        className="text-slate-400 hover:text-red-400 hover:bg-slate-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${bin.hlActive ? 'bg-green-400' : 'bg-gray-600'}`}></div>
                      <span className="text-sm text-slate-300">HL Active</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${bin.lockActive ? 'bg-cyan-400' : 'bg-gray-600'}`}></div>
                      <span className="text-sm text-slate-300">Lock Active</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {filteredBins.length === 0 && (
              <div className="text-center py-12">
                <p className="text-slate-400">No bin materials found</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}