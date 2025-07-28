import React, { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { Search, Filter, Plus, Play, Pause, Square, RotateCcw, Edit, Trash2, Activity, Factory, Target, Timer, TrendingUp, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { useToast } from '@/hooks/use-toast'
import { apiRequest } from '@/lib/queryClient'
import type { ProductionOrder, InsertProductionOrder, UpdateProductionOrder } from '@shared/schema'

// Production Order form schema
const productionOrderSchema = z.object({
  orderNumber: z.string().min(1, "Order number is required"),
  productionLine: z.string().min(1, "Production line is required"),
  productName: z.string().min(1, "Product name is required"),
  targetQuantity: z.number().min(0.1, "Target quantity must be positive"),
  unit: z.string().default('kg'),
  priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
  estimatedDuration: z.number().min(1, "Duration must be at least 1 minute").optional(),
})

type ProductionOrderFormData = z.infer<typeof productionOrderSchema>

const getStatusColor = (status: string) => {
  switch (status) {
    case 'running':
      return 'text-green-400 bg-green-500/10 border-green-500/20'
    case 'paused':
      return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
    case 'completed':
      return 'text-blue-400 bg-blue-500/10 border-blue-500/20'
    case 'stopped':
      return 'text-red-400 bg-red-500/10 border-red-500/20'
    case 'queued':
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
    default:
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'urgent':
      return 'text-red-400 bg-red-500/10 border-red-500/20'
    case 'high':
      return 'text-orange-400 bg-orange-500/10 border-orange-500/20'
    case 'normal':
      return 'text-blue-400 bg-blue-500/10 border-blue-500/20'
    case 'low':
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
    default:
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
  }
}

export default function Production() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterLine, setFilterLine] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterPriority, setFilterPriority] = useState('All')
  const [editingOrder, setEditingOrder] = useState<ProductionOrder | null>(null)
  const [showCreateDialog, setShowCreateDialog] = useState(false)

  const { toast } = useToast()
  const queryClient = useQueryClient()

  // Fetch production orders
  const { data: orders = [], isLoading } = useQuery<ProductionOrder[]>({
    queryKey: ['/api/production-orders'],
  })

  // Create mutation
  const createMutation = useMutation({
    mutationFn: (data: InsertProductionOrder) => apiRequest('/api/production-orders', 'POST', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/production-orders'] })
      setShowCreateDialog(false)
      form.reset()
      toast({
        title: "Success",
        description: "Production order created successfully",
      })
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create production order",
        variant: "destructive",
      })
    },
  })

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number, data: UpdateProductionOrder }) => 
      apiRequest(`/api/production-orders/${id}`, 'PATCH', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/production-orders'] })
      setEditingOrder(null)
      toast({
        title: "Success",
        description: "Production order updated successfully",
      })
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update production order",
        variant: "destructive",
      })
    },
  })

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id: number) => apiRequest(`/api/production-orders/${id}`, 'DELETE'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/production-orders'] })
      toast({
        title: "Success",
        description: "Production order deleted successfully",
      })
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to delete production order",
        variant: "destructive",
      })
    },
  })

  // Form setup
  const form = useForm<ProductionOrderFormData>({
    resolver: zodResolver(productionOrderSchema),
    defaultValues: {
      orderNumber: '',
      productionLine: '',
      productName: '',
      targetQuantity: 0,
      unit: 'kg',
      priority: 'normal',
      estimatedDuration: undefined,
    },
  })

  // Filter orders
  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLine = filterLine === 'All' || order.productionLine === filterLine
    const matchesStatus = filterStatus === 'All' || order.status === filterStatus
    const matchesPriority = filterPriority === 'All' || order.priority === filterPriority
    return matchesSearch && matchesLine && matchesStatus && matchesPriority
  })

  // Calculate KPIs
  const activeLines = orders.filter(o => o.status === 'running').length
  const queuedOrders = orders.filter(o => o.status === 'queued').length
  const completedToday = orders.filter(o => o.status === 'completed').length
  const totalOutput = orders.filter(o => o.status === 'running').reduce((sum, o) => sum + (o.currentQuantity || 0), 0)
  const totalProgress = orders.length > 0 ? orders.reduce((sum, o) => sum + (o.progress || 0), 0) / orders.length : 0
  const efficiency = Math.round(totalProgress)

  const onSubmit = (data: ProductionOrderFormData) => {
    const orderData: InsertProductionOrder = {
      ...data,
      currentQuantity: 0,
      progress: 0,
      status: 'queued',
    }
    createMutation.mutate(orderData)
  }

  const handleStatusChange = (orderId: number, newStatus: string) => {
    const updateData: UpdateProductionOrder = { status: newStatus }
    
    // Set timestamps based on status
    if (newStatus === 'running') {
      updateData.startTime = new Date()
    } else if (newStatus === 'completed' || newStatus === 'stopped') {
      updateData.endTime = new Date()
      if (newStatus === 'completed') {
        updateData.progress = 100
      }
    }
    
    updateMutation.mutate({ id: orderId, data: updateData })
  }

  const productionLines = ['Production Line 1', 'Production Line 2', 'Production Line 3']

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
            value={activeLines.toString()}
            subtitle="Running"
            icon="activity"
            color="green"
            chartType="gauge"
          />
          <KPICard
            title="ORDERS QUEUE"
            value={queuedOrders.toString()}
            subtitle="Pending"
            icon="gauge"
            color="orange"
            chartType="bar"
          />
          <KPICard
            title="TOTAL OUTPUT"
            value={`${(totalOutput / 1000).toFixed(1)}K`}
            subtitle="kg"
            icon="activity"
            color="blue"
            chartType="line"
          />
          <KPICard
            title="EFFICIENCY"
            value={`${efficiency}%`}
            subtitle="Overall"
            icon="gauge"
            color="purple"
            chartType="gauge"
          />
          <KPICard
            title="COMPLETED"
            value={completedToday.toString()}
            subtitle="Today"
            icon="activity"
            color="green"
            chartType="circle"
          />
          <KPICard
            title="UTILIZATION"
            value={`${Math.round(activeLines / productionLines.length * 100)}%`}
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
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-green-600 hover:bg-green-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    New Order
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Create Production Order</DialogTitle>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="orderNumber"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Order Number</FormLabel>
                              <FormControl>
                                <Input {...field} placeholder="PO-2025-001" className="bg-slate-800/50 border-slate-600" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="productionLine"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Production Line</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-slate-800/50 border-slate-600">
                                    <SelectValue placeholder="Select line" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-slate-800 border-slate-600">
                                  {productionLines.map(line => (
                                    <SelectItem key={line} value={line}>{line}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="productName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Product Name</FormLabel>
                              <FormControl>
                                <Input {...field} placeholder="Premium Feed Mix A" className="bg-slate-800/50 border-slate-600" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="targetQuantity"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Target Quantity (kg)</FormLabel>
                              <FormControl>
                                <Input 
                                  {...field} 
                                  type="number" 
                                  placeholder="1000"
                                  className="bg-slate-800/50 border-slate-600"
                                  onChange={e => field.onChange(Number(e.target.value))}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="priority"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Priority</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="bg-slate-800/50 border-slate-600">
                                    <SelectValue />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent className="bg-slate-800 border-slate-600">
                                  <SelectItem value="low">Low</SelectItem>
                                  <SelectItem value="normal">Normal</SelectItem>
                                  <SelectItem value="high">High</SelectItem>
                                  <SelectItem value="urgent">Urgent</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="estimatedDuration"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Estimated Duration (minutes)</FormLabel>
                              <FormControl>
                                <Input 
                                  {...field} 
                                  type="number" 
                                  placeholder="120"
                                  className="bg-slate-800/50 border-slate-600"
                                  onChange={e => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <div className="flex justify-end gap-3 pt-4">
                        <Button type="button" variant="outline" onClick={() => setShowCreateDialog(false)}>
                          Cancel
                        </Button>
                        <Button type="submit" disabled={createMutation.isPending}>
                          {createMutation.isPending ? 'Creating...' : 'Create Order'}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
            
            {/* Filters */}
            <div className="grid grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Search Orders</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search by product or order..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-slate-800/50 border-slate-600 text-white placeholder-slate-400"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Line Filter</label>
                <Select value={filterLine} onValueChange={setFilterLine}>
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="All">All Lines</SelectItem>
                    {productionLines.map(line => (
                      <SelectItem key={line} value={line}>{line}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Status Filter</label>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="All">All Status</SelectItem>
                    <SelectItem value="queued">Queued</SelectItem>
                    <SelectItem value="running">Running</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="stopped">Stopped</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Priority Filter</label>
                <Select value={filterPriority} onValueChange={setFilterPriority}>
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 border-slate-600">
                    <SelectItem value="All">All Priority</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button 
                  variant="outline" 
                  className="bg-slate-800/50 border-slate-600 text-white hover:bg-slate-700"
                  onClick={() => {
                    setSearchTerm('')
                    setFilterLine('All')
                    setFilterStatus('All')
                    setFilterPriority('All')
                  }}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="p-6">
            {isLoading ? (
              <div className="text-center py-8 text-slate-400">Loading orders...</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700/30">
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Order</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Product</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Line</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Quantity</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Progress</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Priority</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Controls</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-slate-300">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="border-b border-slate-700/30 hover:bg-slate-800/30">
                        <td className="px-4 py-3 text-cyan-400 font-mono">{order.orderNumber}</td>
                        <td className="px-4 py-3 text-white">{order.productName}</td>
                        <td className="px-4 py-3 text-slate-300">{order.productionLine}</td>
                        <td className="px-4 py-3 text-white">
                          {order.currentQuantity?.toLocaleString()} / {order.targetQuantity.toLocaleString()} {order.unit}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-16 bg-slate-700 rounded-full h-2">
                              <div 
                                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${order.progress || 0}%` }}
                              />
                            </div>
                            <span className="text-xs text-slate-300">{Math.round(order.progress || 0)}%</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-xs font-medium rounded ${getPriorityColor(order.priority)}`}>
                            {order.priority.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-xs font-medium rounded ${getStatusColor(order.status)}`}>
                            {order.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            {order.status === 'queued' && (
                              <Button 
                                size="sm" 
                                className="h-7 w-7 p-0 bg-green-600/20 border border-green-500 hover:bg-green-600/30"
                                onClick={() => handleStatusChange(order.id, 'running')}
                                disabled={updateMutation.isPending}
                              >
                                <Play className="h-3 w-3 text-green-400" />
                              </Button>
                            )}
                            {order.status === 'running' && (
                              <>
                                <Button 
                                  size="sm" 
                                  className="h-7 w-7 p-0 bg-yellow-600/20 border border-yellow-500 hover:bg-yellow-600/30"
                                  onClick={() => handleStatusChange(order.id, 'paused')}
                                  disabled={updateMutation.isPending}
                                >
                                  <Pause className="h-3 w-3 text-yellow-400" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="h-7 w-7 p-0 bg-red-600/20 border border-red-500 hover:bg-red-600/30"
                                  onClick={() => handleStatusChange(order.id, 'stopped')}
                                  disabled={updateMutation.isPending}
                                >
                                  <Square className="h-3 w-3 text-red-400" />
                                </Button>
                              </>
                            )}
                            {order.status === 'paused' && (
                              <>
                                <Button 
                                  size="sm" 
                                  className="h-7 w-7 p-0 bg-green-600/20 border border-green-500 hover:bg-green-600/30"
                                  onClick={() => handleStatusChange(order.id, 'running')}
                                  disabled={updateMutation.isPending}
                                >
                                  <Play className="h-3 w-3 text-green-400" />
                                </Button>
                                <Button 
                                  size="sm" 
                                  className="h-7 w-7 p-0 bg-red-600/20 border border-red-500 hover:bg-red-600/30"
                                  onClick={() => handleStatusChange(order.id, 'stopped')}
                                  disabled={updateMutation.isPending}
                                >
                                  <Square className="h-3 w-3 text-red-400" />
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="h-7 w-7 p-0 bg-blue-600/20 border-blue-500 hover:bg-blue-600/30"
                              onClick={() => setEditingOrder(order)}
                            >
                              <Edit className="h-3 w-3 text-blue-400" />
                            </Button>
                            
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="h-7 w-7 p-0 bg-red-600/20 border-red-500 hover:bg-red-600/30"
                                >
                                  <Trash2 className="h-3 w-3 text-red-400" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent className="bg-slate-900 border-slate-700">
                                <AlertDialogHeader>
                                  <AlertDialogTitle className="text-white">Delete Production Order</AlertDialogTitle>
                                  <AlertDialogDescription className="text-slate-300">
                                    Are you sure you want to delete order "{order.orderNumber}"? This action cannot be undone.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel className="bg-slate-800 text-white border-slate-600">Cancel</AlertDialogCancel>
                                  <AlertDialogAction 
                                    className="bg-red-600 hover:bg-red-700"
                                    onClick={() => deleteMutation.mutate(order.id)}
                                  >
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredOrders.length === 0 && (
                      <tr>
                        <td colSpan={9} className="p-8 text-center text-slate-400">
                          No production orders found matching your criteria
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}