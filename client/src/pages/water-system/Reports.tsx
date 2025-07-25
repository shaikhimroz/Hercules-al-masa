import { useState, useEffect } from 'react'
import { Calendar, Download, FileText, Filter, Printer, Search, Sun, Moon, GripVertical, Edit3, Save, X, Plus, Settings, Move, Trash2, Eye, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { WaterSystemLayout } from '@/components/water-system/WaterSystemLayout'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core'
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy, horizontalListSortingStrategy } from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'

// Mock data for different report types
const dailyReportData = [
  { time: '00:00', production: '4,250 m³', quality: '98.5%', energy: '325 kWh', alerts: 0 },
  { time: '04:00', production: '4,180 m³', quality: '97.8%', energy: '312 kWh', alerts: 1 },
  { time: '08:00', production: '4,520 m³', quality: '99.1%', energy: '358 kWh', alerts: 0 },
  { time: '12:00', production: '4,680 m³', quality: '98.9%', energy: '374 kWh', alerts: 0 },
  { time: '16:00', production: '4,450 m³', quality: '98.2%', energy: '348 kWh', alerts: 2 },
  { time: '20:00', production: '4,320 m³', quality: '97.6%', energy: '335 kWh', alerts: 1 }
]

const weeklyReportData = [
  { week: 'Week 1', totalProduction: '156,500 m³', avgQuality: '98.2%', totalEnergy: '12,450 kWh', downtime: '2.5h' },
  { week: 'Week 2', totalProduction: '162,800 m³', avgQuality: '98.7%', totalEnergy: '12,980 kWh', downtime: '1.8h' },
  { week: 'Week 3', totalProduction: '158,900 m³', avgQuality: '97.9%', totalEnergy: '12,670 kWh', downtime: '3.2h' },
  { week: 'Week 4', totalProduction: '164,200 m³', avgQuality: '98.5%', totalEnergy: '13,120 kWh', downtime: '2.1h' }
]

const monthlyReportData = [
  { month: 'January', production: '642,400 m³', quality: '98.3%', energy: '51,220 kWh', efficiency: '94.5%' },
  { month: 'February', production: '598,200 m³', quality: '97.8%', energy: '47,680 kWh', efficiency: '93.2%' },
  { month: 'March', production: '671,500 m³', quality: '98.7%', energy: '53,560 kWh', efficiency: '95.1%' },
  { month: 'April', production: '654,800 m³', quality: '98.1%', energy: '52,180 kWh', efficiency: '94.8%' }
]

const detailedReportData = [
  { facility: 'Riyadh Plant A', batch: 'RPA-2024-001', product: 'Treated Water', startTime: '08:00', endTime: '16:00', yield: '95.2%', notes: 'Normal operation' },
  { facility: 'Jeddah Plant B', batch: 'JPB-2024-002', product: 'Purified Water', startTime: '06:00', endTime: '14:00', yield: '97.8%', notes: 'High efficiency' },
  { facility: 'Dammam Plant C', batch: 'DPC-2024-003', product: 'Treated Water', startTime: '10:00', endTime: '18:00', yield: '94.1%', notes: 'Minor maintenance' },
  { facility: 'Medina Plant D', batch: 'MPD-2024-004', product: 'Distilled Water', startTime: '09:00', endTime: '17:00', yield: '96.5%', notes: 'Optimal conditions' }
]

const materialConsumptionData = [
  { material: 'Chlorine', consumed: '125.6 kg', unit: 'kg/day', cost: '$456.78', supplier: 'ChemCorp Ltd' },
  { material: 'Coagulant', consumed: '89.2 kg', unit: 'kg/day', cost: '$234.56', supplier: 'WaterTech Inc' },
  { material: 'pH Adjuster', consumed: '67.8 L', unit: 'L/day', cost: '$178.90', supplier: 'AquaChem Co' },
  { material: 'Filter Media', consumed: '12.3 m³', unit: 'm³/week', cost: '$567.23', supplier: 'FilterMax Pro' },
  { material: 'Membrane', consumed: '2.1 units', unit: 'units/month', cost: '$1,234.50', supplier: 'MemTech Solutions' }
]

// Edit Tab Dialog Component
function EditTabDialog({ 
  tab, 
  isOpen, 
  onClose, 
  onSave 
}: {
  tab: { id: string; label: string; icon: any; editable?: boolean }
  isOpen: boolean
  onClose: () => void
  onSave: (newLabel: string) => void
}) {
  const [editLabel, setEditLabel] = useState(tab.label)

  const handleSave = () => {
    if (editLabel.trim() && editLabel !== tab.label) {
      onSave(editLabel.trim())
    }
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-white">Edit Tab Name</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label className="text-slate-300">Tab Name</Label>
            <Input
              value={editLabel}
              onChange={(e) => setEditLabel(e.target.value)}
              className="bg-slate-800 border-slate-600 text-white"
              onKeyPress={(e) => e.key === 'Enter' && handleSave()}
            />
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Draggable Tab Component
function DraggableTab({ tab, isActive, onClick, onEdit, onDelete, isCustomizable }: {
  tab: { id: string; label: string; icon: any; editable?: boolean }
  isActive: boolean
  onClick: () => void
  onEdit: () => void
  onDelete: () => void
  isCustomizable: boolean
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tab.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  // Ensure icon is a proper React component
  const getIcon = () => {
    if (typeof tab.icon === 'function') {
      return tab.icon
    }
    // Fallback to FileText if icon is invalid
    return FileText
  }
  
  const Icon = getIcon()

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        relative group flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-300
        ${isActive
          ? 'bg-cyan-600/20 text-cyan-400 border border-cyan-500/40 shadow-lg shadow-cyan-500/20'
          : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
        }
        ${isDragging ? 'z-50' : ''}
      `}
    >
      {isCustomizable && (
        <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
          <GripVertical className="h-3 w-3 text-slate-500" />
        </div>
      )}
      <Icon className="h-4 w-4" />
      <button onClick={onClick} className="text-sm font-medium flex-1 text-left">
        {tab.label}
      </button>
      {isCustomizable && (
        <div className="opacity-0 group-hover:opacity-100 flex space-x-1 transition-opacity">
          <button onClick={onEdit} className="p-1 hover:bg-slate-700 rounded">
            <Edit3 className="h-3 w-3" />
          </button>
          {tab.editable && (
            <button onClick={onDelete} className="p-1 hover:bg-red-600 rounded">
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

// Customizable Report Tabs Component
function CustomizableReportTabs({ 
  tabs, 
  activeTab, 
  onTabChange, 
  onTabsReorder, 
  onTabEdit, 
  onTabDelete, 
  onTabAdd,
  isCustomizable 
}: {
  tabs: Array<{ id: string; label: string; icon: any; editable?: boolean }>
  activeTab: string
  onTabChange: (tab: string) => void
  onTabsReorder: (tabs: Array<{ id: string; label: string; icon: any; editable?: boolean }>) => void
  onTabEdit: (tabId: string, newLabel: string) => void
  onTabDelete: (tabId: string) => void
  onTabAdd: (label: string) => void
  isCustomizable: boolean
}) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const [showAddDialog, setShowAddDialog] = useState(false)
  const [newTabLabel, setNewTabLabel] = useState('')
  const [editingTab, setEditingTab] = useState<{ id: string; label: string; icon: any; editable?: boolean } | null>(null)

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = tabs.findIndex(tab => tab.id === active.id)
      const newIndex = tabs.findIndex(tab => tab.id === over.id)
      onTabsReorder(arrayMove(tabs, oldIndex, newIndex))
    }
  }

  const handleAddTab = () => {
    if (newTabLabel.trim()) {
      onTabAdd(newTabLabel.trim())
      setNewTabLabel('')
      setShowAddDialog(false)
    }
  }

  return (
    <div className="flex items-center space-x-2">
      <div className="flex space-x-1 bg-slate-950/50 p-1 rounded-lg border border-slate-700/30 flex-1 overflow-x-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={tabs.map(tab => tab.id)} strategy={horizontalListSortingStrategy}>
            {tabs.map((tab) => (
              <DraggableTab
                key={tab.id}
                tab={tab}
                isActive={activeTab === tab.id}
                onClick={() => onTabChange(tab.id)}
                onEdit={() => setEditingTab(tab)}
                onDelete={() => onTabDelete(tab.id)}
                isCustomizable={isCustomizable}
              />
            ))}
          </SortableContext>
        </DndContext>
      </div>
      
      {editingTab && (
        <EditTabDialog
          tab={editingTab}
          isOpen={!!editingTab}
          onClose={() => setEditingTab(null)}
          onSave={(newLabel) => onTabEdit(editingTab.id, newLabel)}
        />
      )}
      
      {isCustomizable && (
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
              <Plus className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-slate-900 border-slate-700">
            <DialogHeader>
              <DialogTitle className="text-white">Add New Report Tab</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label className="text-slate-300">Tab Name</Label>
                <Input
                  value={newTabLabel}
                  onChange={(e) => setNewTabLabel(e.target.value)}
                  placeholder="Enter tab name..."
                  className="bg-slate-800 border-slate-600 text-white"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddTab()}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddTab} disabled={!newTabLabel.trim()}>
                  Add Tab
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}

// Export Buttons Component
function ExportButtons({ onPrint, onExport }: { onPrint: () => void; onExport: () => void }) {
  return (
    <div className="flex space-x-3">
      <Button
        onClick={onPrint}
        className="bg-slate-700 hover:bg-slate-600 text-white border border-slate-600 hover:border-slate-500 
                   hover:shadow-lg hover:shadow-slate-500/20 transition-all duration-300"
        size="sm"
      >
        <Printer className="h-4 w-4 mr-2" />
        Print Report
      </Button>
      <Button
        onClick={onExport}
        className="bg-green-700 hover:bg-green-600 text-white border border-green-600 hover:border-green-500
                   hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300"
        size="sm"
      >
        <Download className="h-4 w-4 mr-2" />
        Export to CSV
      </Button>
    </div>
  )
}

// Report Filters Component
function ReportFilters() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-slate-950/50 rounded-lg border border-slate-700/30">
      <div className="space-y-2">
        <label className="text-sm text-slate-300">Date Range</label>
        <div className="flex space-x-2">
          <Input
            type="date"
            className="bg-slate-800 border-slate-600 text-white text-sm"
            defaultValue="2024-01-01"
          />
          <Input
            type="date"
            className="bg-slate-800 border-slate-600 text-white text-sm"
            defaultValue="2024-01-31"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-slate-300">Product</label>
        <Select defaultValue="all">
          <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-600">
            <SelectItem value="all" className="text-white hover:bg-slate-700">All Products</SelectItem>
            <SelectItem value="treated" className="text-white hover:bg-slate-700">Treated Water</SelectItem>
            <SelectItem value="purified" className="text-white hover:bg-slate-700">Purified Water</SelectItem>
            <SelectItem value="distilled" className="text-white hover:bg-slate-700">Distilled Water</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-slate-300">Batch</label>
        <Select defaultValue="all">
          <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-600">
            <SelectItem value="all" className="text-white hover:bg-slate-700">All Batches</SelectItem>
            <SelectItem value="rpa" className="text-white hover:bg-slate-700">RPA Series</SelectItem>
            <SelectItem value="jpb" className="text-white hover:bg-slate-700">JPB Series</SelectItem>
            <SelectItem value="dpc" className="text-white hover:bg-slate-700">DPC Series</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm text-slate-300">Shift</label>
        <Select defaultValue="all">
          <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-600">
            <SelectItem value="all" className="text-white hover:bg-slate-700">All Shifts</SelectItem>
            <SelectItem value="morning" className="text-white hover:bg-slate-700">Morning (6:00-14:00)</SelectItem>
            <SelectItem value="afternoon" className="text-white hover:bg-slate-700">Afternoon (14:00-22:00)</SelectItem>
            <SelectItem value="night" className="text-white hover:bg-slate-700">Night (22:00-6:00)</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

// Draggable Column Header
function DraggableColumnHeader({ 
  header, 
  index, 
  onEdit, 
  onDelete, 
  isCustomizable 
}: {
  header: string
  index: number
  onEdit: (index: number, newHeader: string) => void
  onDelete: (index: number) => void
  isCustomizable: boolean
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: `header-${index}` })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <th
      ref={setNodeRef}
      style={style}
      className={`
        group relative px-6 py-3 text-left text-xs font-medium text-cyan-400 uppercase tracking-wider
        ${isDragging ? 'z-50' : ''}
      `}
    >
      <div className="flex items-center space-x-2">
        {isCustomizable && (
          <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
            <GripVertical className="h-3 w-3 text-slate-500" />
          </div>
        )}
        <span className="flex-1">{header}</span>
        {isCustomizable && (
          <div className="opacity-0 group-hover:opacity-100 flex space-x-1 transition-opacity">
            <button
              onClick={() => {
                const newHeader = prompt('Edit column header:', header)
                if (newHeader && newHeader !== header) {
                  onEdit(index, newHeader)
                }
              }}
              className="p-1 hover:bg-slate-700 rounded"
            >
              <Edit3 className="h-3 w-3" />
            </button>
            <button
              onClick={() => onDelete(index)}
              className="p-1 hover:bg-red-600 rounded"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>
    </th>
  )
}

// Customizable Report Table Component
function CustomizableReportTable({ 
  headers, 
  data, 
  onHeadersReorder, 
  onHeaderEdit, 
  onHeaderDelete, 
  onHeaderAdd,
  isCustomizable 
}: {
  headers: string[]
  data: any[]
  onHeadersReorder: (headers: string[]) => void
  onHeaderEdit: (index: number, newHeader: string) => void
  onHeaderDelete: (index: number) => void
  onHeaderAdd: (header: string) => void
  isCustomizable: boolean
}) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const [showAddDialog, setShowAddDialog] = useState(false)
  const [newHeaderName, setNewHeaderName] = useState('')

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const activeIndex = parseInt(active.id.toString().split('-')[1])
      const overIndex = parseInt(over.id.toString().split('-')[1])
      onHeadersReorder(arrayMove(headers, activeIndex, overIndex))
    }
  }

  const handleAddHeader = () => {
    if (newHeaderName.trim()) {
      onHeaderAdd(newHeaderName.trim())
      setNewHeaderName('')
      setShowAddDialog(false)
    }
  }

  return (
    <div className="bg-slate-950/50 rounded-lg border border-slate-700/30 overflow-hidden">
      {isCustomizable && (
        <div className="p-4 border-b border-slate-700/30 flex justify-between items-center">
          <span className="text-sm text-slate-400">Drag column headers to reorder</span>
          <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Column
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-900 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">Add New Column</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Column Header</Label>
                  <Input
                    value={newHeaderName}
                    onChange={(e) => setNewHeaderName(e.target.value)}
                    placeholder="Enter column header..."
                    className="bg-slate-800 border-slate-600 text-white"
                    onKeyPress={(e) => e.key === 'Enter' && handleAddHeader()}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddHeader} disabled={!newHeaderName.trim()}>
                    Add Column
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}
      
      <div className="overflow-x-auto max-h-96">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-800/50 border-b border-slate-700">
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext 
                  items={headers.map((_, index) => `header-${index}`)} 
                  strategy={horizontalListSortingStrategy}
                >
                  {headers.map((header, index) => (
                    <DraggableColumnHeader
                      key={`header-${index}`}
                      header={header}
                      index={index}
                      onEdit={onHeaderEdit}
                      onDelete={onHeaderDelete}
                      isCustomizable={isCustomizable}
                    />
                  ))}
                </SortableContext>
              </DndContext>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-slate-800/30 transition-colors duration-200">
                {Object.values(row).map((value: any, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// Dark Mode Toggle Component
function DarkModeToggle() {
  const [isDark, setIsDark] = useState(true)

  const toggleDarkMode = () => {
    setIsDark(!isDark)
    // In a real app, this would toggle document.documentElement.classList
    document.documentElement.classList.toggle('dark', !isDark)
  }

  return (
    <Button
      onClick={toggleDarkMode}
      variant="outline"
      size="sm"
      className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-cyan-400 
                 hover:border-cyan-500/40 transition-all duration-300"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  )
}

// Per-Tab Report Filters Component
function TabSpecificFilters({ tabId }: { tabId: string }) {
  const [dateRange, setDateRange] = useState({ start: '', end: '' })
  const [viewType, setViewType] = useState('table')

  const getTabSpecificFilters = () => {
    switch (tabId) {
      case 'daily':
        return (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm text-slate-300">Select Date:</label>
              <Input 
                type="date" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-40" 
              />
            </div>
            <div className="flex items-center space-x-2">
              <label className="text-sm text-slate-300">Shift:</label>
              <Select>
                <SelectTrigger className="bg-slate-800 border-slate-600 text-white w-32">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-600">
                  <SelectItem value="all">All Shifts</SelectItem>
                  <SelectItem value="morning">Morning</SelectItem>
                  <SelectItem value="afternoon">Afternoon</SelectItem>
                  <SelectItem value="night">Night</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )
      case 'weekly':
        return (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm text-slate-300">Week Range:</label>
              <Input 
                type="week" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-40" 
              />
              <span className="text-slate-400">to</span>
              <Input 
                type="week" 
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-40" 
              />
            </div>
          </div>
        )
      case 'monthly':
        return (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm text-slate-300">Select Month Start Date and Time:</label>
              <Input 
                type="month" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-40" 
              />
            </div>
          </div>
        )
      case 'detailed':
        return (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm text-slate-300">Date Range:</label>
              <Input 
                type="date" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-36" 
              />
              <span className="text-slate-400">to</span>
              <Input 
                type="date" 
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-36" 
              />
            </div>
            <div className="flex items-center space-x-2">
              <label className="text-sm text-slate-300">Facility:</label>
              <Select>
                <SelectTrigger className="bg-slate-800 border-slate-600 text-white w-40">
                  <SelectValue placeholder="All Facilities" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-600">
                  <SelectItem value="all">All Facilities</SelectItem>
                  <SelectItem value="riyadh">Riyadh Plant</SelectItem>
                  <SelectItem value="jeddah">Jeddah Plant</SelectItem>
                  <SelectItem value="dammam">Dammam Plant</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )
      case 'material':
        return (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm text-slate-300">Period:</label>
              <Input 
                type="date" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-36" 
              />
              <span className="text-slate-400">to</span>
              <Input 
                type="date" 
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-36" 
              />
            </div>
            <div className="flex items-center space-x-2">
              <label className="text-sm text-slate-300">Material Type:</label>
              <Select>
                <SelectTrigger className="bg-slate-800 border-slate-600 text-white w-40">
                  <SelectValue placeholder="All Materials" />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-600">
                  <SelectItem value="all">All Materials</SelectItem>
                  <SelectItem value="chemicals">Chemicals</SelectItem>
                  <SelectItem value="filters">Filters</SelectItem>
                  <SelectItem value="membranes">Membranes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )
      default:
        return (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <label className="text-sm text-slate-300">Date Range:</label>
              <Input 
                type="date" 
                value={dateRange.start}
                onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-36" 
              />
              <span className="text-slate-400">to</span>
              <Input 
                type="date" 
                value={dateRange.end}
                onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                className="bg-slate-800 border-slate-600 text-white w-36" 
              />
            </div>
          </div>
        )
    }
  }

  return (
    <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700/30">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          {getTabSpecificFilters()}
        </div>
        <div className="flex items-center space-x-3">
          <Button
            onClick={() => setViewType('table')}
            variant={viewType === 'table' ? 'default' : 'outline'}
            size="sm"
            className={`
              ${viewType === 'table'
                ? 'bg-cyan-600 hover:bg-cyan-700 text-white'
                : 'border-slate-600 text-slate-300 hover:bg-slate-700'
              }
            `}
          >
            <Eye className="h-4 w-4 mr-2" />
            VIEW
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <Printer className="h-4 w-4 mr-2" />
            PRINT
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-slate-600 text-slate-300 hover:bg-slate-700"
          >
            <Download className="h-4 w-4 mr-2" />
            EXPORT TO CSV
          </Button>
        </div>
      </div>
    </div>
  )
}

// Helper function to get proper icon component based on tab ID
const getIconComponent = (tabId: string) => {
  switch (tabId) {
    case 'product-batch':
    case 'detailed-report':
      return FileText
    case 'nfm-weekly':
    case 'nfm-monthly':
    case 'daily-report':
      return Calendar
    case 'material-consumption':
    case 'total-material':
      return Filter
    default:
      return FileText
  }
}

export function Reports() {
  const [activeTab, setActiveTab] = useState('product-batch')
  const [isCustomizable, setIsCustomizable] = useState(false)
  
  // NFM-style report tabs
  const [tabs, setTabs] = useState([
    { id: 'product-batch', label: 'Product Batch Summary', icon: FileText, editable: false },
    { id: 'nfm-weekly', label: 'NFM Weekly', icon: Calendar, editable: false },
    { id: 'nfm-monthly', label: 'NFM Monthly', icon: Calendar, editable: false },
    { id: 'daily-report', label: 'Daily Report', icon: Calendar, editable: false },
    { id: 'detailed-report', label: 'Detailed Report', icon: FileText, editable: false },
    { id: 'material-consumption', label: 'Material Consumption Report', icon: Filter, editable: false },
    { id: 'total-material', label: 'Total Material Consumption', icon: Filter, editable: false }
  ])

  // NFM-style filters with batch-related selections
  const [tabFilters, setTabFilters] = useState({
    'product-batch': { 
      startDate: '06/01/2025 07:00',
      endDate: '06/30/2025 07:00',
      product: '',
      batch: '',
      material: ''
    },
    'nfm-weekly': { 
      weekStartDate: '06/30/2025 07:00'
    },
    'nfm-monthly': { 
      month: '2025-06'
    },
    'daily-report': { 
      dailyStartDate: '07/16/2025 07:00'
    },
    'detailed-report': { 
      startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], 
      endDate: new Date().toISOString().split('T')[0] 
    },
    'material-consumption': { 
      period: 'last-month' 
    },
    'total-material': { 
      period: 'current-month' 
    }
  })
  
  // Force re-render when filters change to update data
  const [dataKey, setDataKey] = useState(0)
  
  // Update data when tab or filters change
  useEffect(() => {
    setDataKey(prev => prev + 1)
  }, [activeTab, tabFilters])

  // NFM-style headers matching your reference images
  const [customHeaders, setCustomHeaders] = useState<{ [key: string]: string[] }>({
    'product-batch': ['Batch Name', 'Product Name', 'Material Name', 'Material Code', 'SetPoint', 'Actual', 'Order ID'],
    'nfm-weekly': ['Product Name', 'No Of Batches', 'Sum SP', 'Sum Act', 'Eff Kg', 'Eff %'],
    'nfm-monthly': ['Product Name', 'No Of Batches', 'Sum SP', 'Sum Act', 'Eff Kg', 'Eff %'],
    'daily-report': ['Product Name', 'No Of Batches', 'Sum SP', 'Sum Act', 'Eff Kg', 'Eff %'],
    'detailed-report': ['Facility', 'Batch', 'Product', 'Start Time', 'End Time', 'Yield', 'Notes'],
    'material-consumption': ['Material', 'Consumed', 'Unit', 'Cost', 'Supplier'],
    'total-material': ['Material', 'Total Consumed', 'Unit', 'Total Cost', 'Avg Cost']
  })



  // Load customization from localStorage
  useEffect(() => {
    const savedCustomization = localStorage.getItem('reports-customization')
    if (savedCustomization) {
      const parsed = JSON.parse(savedCustomization)
      // Restore tabs but ensure icons are proper React components
      if (parsed.tabs) {
        const restoredTabs = parsed.tabs.map((tab: any) => ({
          ...tab,
          icon: getIconComponent(tab.id) // Use a function to get the proper icon
        }))
        setTabs(restoredTabs)
      }
      setCustomHeaders(parsed.headers || customHeaders)
    }
  }, [])

  // Save customization to localStorage
  const saveCustomization = () => {
    localStorage.setItem('reports-customization', JSON.stringify({
      tabs,
      headers: customHeaders
    }))
  }

  useEffect(() => {
    if (isCustomizable) {
      saveCustomization()
    }
  }, [tabs, customHeaders, isCustomizable])

  // Tab management functions
  const handleTabsReorder = (newTabs: Array<{ id: string; label: string; icon: any; editable?: boolean }>) => {
    setTabs(newTabs)
  }

  const handleTabEdit = (tabId: string, newLabel: string) => {
    setTabs(tabs.map(tab => tab.id === tabId ? { ...tab, label: newLabel } : tab))
  }

  const handleTabDelete = (tabId: string) => {
    const newTabs = tabs.filter(tab => tab.id !== tabId)
    setTabs(newTabs)
    if (activeTab === tabId && newTabs.length > 0) {
      setActiveTab(newTabs[0].id)
    }
  }

  const handleTabAdd = (label: string) => {
    const newId = `custom-${Date.now()}`
    setTabs([...tabs, { id: newId, label, icon: FileText, editable: true }])
    setCustomHeaders({ ...customHeaders, [newId]: ['Column 1', 'Column 2', 'Column 3'] })
  }

  // Header management functions
  const handleHeadersReorder = (tabId: string, newHeaders: string[]) => {
    setCustomHeaders({ ...customHeaders, [tabId]: newHeaders })
  }

  const handleHeaderEdit = (tabId: string, index: number, newHeader: string) => {
    const updatedHeaders = [...customHeaders[tabId]]
    updatedHeaders[index] = newHeader
    setCustomHeaders({ ...customHeaders, [tabId]: updatedHeaders })
  }

  const handleHeaderDelete = (tabId: string, index: number) => {
    const updatedHeaders = customHeaders[tabId].filter((_, i) => i !== index)
    setCustomHeaders({ ...customHeaders, [tabId]: updatedHeaders })
  }

  const handleHeaderAdd = (tabId: string, header: string) => {
    const updatedHeaders = [...customHeaders[tabId], header]
    setCustomHeaders({ ...customHeaders, [tabId]: updatedHeaders })
  }



  // Generate NFM-style data matching your reference images
  const generateDynamicData = (tabId: string, dateFilter: any) => {
    const products = ['FM Ruminant 13%', 'FM Meat Makers CR New', 'FM Crushed Corn', 'munitas mix-grain', 'FM Corn Pro M Maker 1', 'FM Broiled Meal Maker -1', 'FM Broiled Pigeon Feed Pellet']
    const materials = ['Cobalt Posticilicate 1', 'Basilius Blend', 'Avastia C1000 Zepr']
    
    switch (tabId) {
      case 'product-batch':
        // Product Batch Summary - matching first image
        return [
          { 'Batch Name': 'PMK 600/GFMAK R', 'Product Name': 'PMK 100331 Rumin', 'Material Name': 'Cobalt Posticilicate 1', 'Material Code': '100069', 'SetPoint': '113.43', 'Actual': '113.84', 'Order ID': '1538' },
          { 'Batch Name': 'PMK 600/GFMAK SL', 'Product Name': 'PMK 100331 Rumin', 'Material Name': 'Cobalt Posticilicate 1', 'Material Code': '100069', 'SetPoint': '113.43', 'Actual': '113.84', 'Order ID': '1538' },
          { 'Batch Name': 'PMK 600/GFMAK C', 'Product Name': 'PMK 100331 Rumin', 'Material Name': 'Basilius Blend', 'Material Code': '100070', 'SetPoint': '265.05', 'Actual': '264.00', 'Order ID': '1539' },
          { 'Batch Name': 'FM LOT - 143/FM R', 'Product Name': 'FM Ruminant 13%', 'Material Name': 'Avastia C1000 Zepr', 'Material Code': '100607', 'SetPoint': '390.90', 'Actual': '579.95', 'Order ID': '1539' },
          { 'Batch Name': 'FM LOT - 143/FM R', 'Product Name': 'FM Ruminant 13%', 'Material Name': 'Avastia C1000 Zepr', 'Material Code': '100607', 'SetPoint': '390.90', 'Actual': '579.95', 'Order ID': '1539' },
          { 'Batch Name': 'FM LOT - 143/FM R', 'Product Name': 'FM Ruminant 13%', 'Material Name': 'Avastia C1000 Zepr', 'Material Code': '100607', 'SetPoint': '390.90', 'Actual': '579.95', 'Order ID': '1539' },
          { 'Batch Name': 'FM LOT - 143/FM R', 'Product Name': 'FM Ruminant 13%', 'Material Name': 'Avastia C1000 Zepr', 'Material Code': '100607', 'SetPoint': '390.90', 'Actual': '579.95', 'Order ID': '1539' },
          { 'Batch Name': 'FM LOT - 143/FM R', 'Product Name': 'FM Ruminant 13%', 'Material Name': 'Avastia C1000 Zepr', 'Material Code': '100607', 'SetPoint': '390.90', 'Actual': '579.95', 'Order ID': '1539' }
        ]
      
      case 'nfm-weekly':
        // NFM Weekly Summary - matching second image
        return [
          { 'Product Name': 'FM Ruminant 13%', 'No Of Batches': '315', 'Sum SP': '544619.30', 'Sum Act': '541519.35', 'Eff Kg': '-2599.95', 'Eff %': '0.28%' },
          { 'Product Name': 'FM Meat Makers CR New', 'No Of Batches': '130', 'Sum SP': '400005.58', 'Sum Act': '400464.08', 'Eff Kg': '458.50', 'Eff %': '0.11%' },
          { 'Product Name': 'FM Crushed Corn', 'No Of Batches': '27', 'Sum SP': '16000.00', 'Sum Act': '16050.23', 'Eff Kg': '50.23', 'Eff %': '0.08%' },
          { 'Product Name': 'munitas mix-grain', 'No Of Batches': '102', 'Sum SP': '297050.00', 'Sum Act': '296881.36', 'Eff Kg': '-1791.36', 'Eff %': '0.60%' },
          { 'Product Name': 'FM Corn Pro M Maker 1', 'No Of Batches': '71', 'Sum SP': '215402.07', 'Sum Act': '217724.44', 'Eff Kg': '2364.45', 'Eff %': '1.09%' },
          { 'Product Name': 'FM Broiled Meal Maker -1', 'No Of Batches': '7', 'Sum SP': '21420.00', 'Sum Act': '21536.57', 'Eff Kg': '116.57', 'Eff %': '0.54%' },
          { 'Product Name': 'FM Broiled Pigeon Feed Pellet', 'No Of Batches': '4', 'Sum SP': '12340.00', 'Sum Act': '12452.46', 'Eff Kg': '212.46', 'Eff %': '1.24%' }
        ]
      
      case 'nfm-monthly':
        // Similar to weekly but with monthly data
        return products.map(product => ({
          'Product Name': product,
          'No Of Batches': `${Math.floor(Math.random() * 500) + 100}`,
          'Sum SP': `${(Math.random() * 1000000 + 100000).toFixed(2)}`,
          'Sum Act': `${(Math.random() * 1000000 + 100000).toFixed(2)}`,
          'Eff Kg': `${(Math.random() * 5000 - 2500).toFixed(2)}`,
          'Eff %': `${(Math.random() * 2).toFixed(2)}%`
        }))
      
      case 'daily-report':
        // Daily Report Summary - matching third image
        return [
          { 'Product Name': 'FM Broiled Egg Matter', 'No Of Batches': '2', 'Sum SP': '6,120.00', 'Sum Act': '7,641.73', 'Eff Kg': '1,521.73', 'Eff %': '24.88%' },
          { 'Product Name': 'FM Crushed Corn', 'No Of Batches': '9', 'Sum SP': '15,333.33', 'Sum Act': '15,336.68', 'Eff Kg': '2.65', 'Eff %': '0.02%' },
          { 'Product Name': 'FM Ruminant 13%', 'No Of Batches': '32', 'Sum SP': '96,663.40', 'Sum Act': '96,212.91', 'Eff Kg': '-261.91', 'Eff %': '0.27%' },
          { 'Product Name': 'FM Meat Makers CR New', 'No Of Batches': '9', 'Sum SP': '23,413.88', 'Sum Act': '23,430.36', 'Eff Kg': '16.68', 'Eff %': '4.08%' },
          { 'Product Name': 'FM AL Vitamin Egg Matter 17%', 'No Of Batches': '4', 'Sum SP': '9,168.00', 'Sum Act': '9,178.50', 'Eff Kg': '10.50', 'Eff %': '0.11%' },
          { 'Product Name': 'FM Corn Pro M Maker 1', 'No Of Batches': '7', 'Sum SP': '9,000.00', 'Sum Act': '9,068.16', 'Eff Kg': '68.17', 'Eff %': '1.46%' },
          { 'Product Name': 'munitas mix-grain', 'No Of Batches': '6', 'Sum SP': '17,460.00', 'Sum Act': '16,905.68', 'Eff Kg': '-549.68', 'Eff %': '3.13%' }
        ]
      
      case 'detailed-report':
        return products.flatMap(product => 
          Array.from({ length: 2 }, (_, i) => ({
            'Facility': 'Main Production Line',
            'Batch': `B${(1000 + Math.random() * 9000).toFixed(0)}`,
            'Product': product,
            'Start Time': new Date(Date.now() - Math.random() * 86400000).toLocaleTimeString(),
            'End Time': new Date(Date.now() - Math.random() * 43200000).toLocaleTimeString(),
            'Yield': `${(85 + Math.random() * 12).toFixed(1)}%`,
            'Notes': Math.random() > 0.7 ? 'Quality check pending' : 'Completed successfully'
          }))
        )
      
      case 'material-consumption':
        return materials.map(material => ({
          'Material': material,
          'Consumed': `${(100 + Math.random() * 500).toFixed(0)} kg`,
          'Unit': 'kg',
          'Cost': `$${(200 + Math.random() * 800).toFixed(2)}`,
          'Supplier': ['ChemCorp', 'AquaSupply', 'WaterTech', 'PureChem'][Math.floor(Math.random() * 4)]
        }))
      
      case 'total-material':
        return materials.map(material => ({
          'Material': material,
          'Total Consumed': `${(1000 + Math.random() * 5000).toFixed(0)} kg`,
          'Unit': 'kg',
          'Total Cost': `$${(2000 + Math.random() * 8000).toFixed(2)}`,
          'Avg Cost': `$${(5 + Math.random() * 15).toFixed(2)}/kg`
        }))
      
      default:
        return [
          { 'Column 1': `Data for ${dateFilter?.toString() || 'current period'}`, 'Column 2': 'Dynamic Value', 'Column 3': `Tab: ${tabId}` },
          { 'Column 1': 'Updated Data', 'Column 2': `${Math.random().toFixed(3)}`, 'Column 3': new Date().toLocaleTimeString() }
        ]
    }
  }

  const getReportData = () => {
    const currentFilter = tabFilters[activeTab]
    const dynamicData = generateDynamicData(activeTab, currentFilter)
    
    return {
      headers: customHeaders[activeTab] || getDefaultHeaders(activeTab),
      data: dynamicData
    }
  }

  const getDefaultHeaders = (tabId: string) => {
    switch (tabId) {
      case 'product-batch': return ['Batch Name', 'Product Name', 'Material Name', 'Material Code', 'SetPoint', 'Actual', 'Order ID']
      case 'nfm-weekly': return ['Product Name', 'No Of Batches', 'Sum SP', 'Sum Act', 'Eff Kg', 'Eff %']
      case 'nfm-monthly': return ['Product Name', 'No Of Batches', 'Sum SP', 'Sum Act', 'Eff Kg', 'Eff %']
      case 'daily-report': return ['Product Name', 'No Of Batches', 'Sum SP', 'Sum Act', 'Eff Kg', 'Eff %']
      case 'detailed-report': return ['Facility', 'Batch', 'Product', 'Start Time', 'End Time', 'Yield', 'Notes']
      case 'material-consumption': return ['Material', 'Consumed', 'Unit', 'Cost', 'Supplier']
      case 'total-material': return ['Material', 'Total Consumed', 'Unit', 'Total Cost', 'Avg Cost']
      default: return ['Column 1', 'Column 2', 'Column 3']
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleExport = () => {
    // Mock CSV export functionality
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Sample,CSV,Export,Data\n" +
      "This,would,be,actual,data\n"
    
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `${activeTab}-report.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }



  return (
    <WaterSystemLayout 
      title="Fakieh Reports Management" 
      subtitle="Comprehensive reporting and analytics dashboard"
    >
      <div className="space-y-6">
        {/* Header with Customization Toggle */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Production Reports</h2>
            <p className="text-slate-400">Generate and export detailed production analytics</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              onClick={() => setIsCustomizable(!isCustomizable)}
              variant={isCustomizable ? "default" : "outline"}
              size="sm"
              className={`
                ${isCustomizable 
                  ? 'bg-cyan-600 hover:bg-cyan-700 text-white' 
                  : 'border-slate-600 text-slate-300 hover:bg-slate-700'
                }
              `}
            >
              <Settings className="h-4 w-4 mr-2" />
              {isCustomizable ? 'Exit Customize' : 'Customize'}
            </Button>
            <DarkModeToggle />
          </div>
        </div>

        {/* Customizable Report Tabs */}
        <CustomizableReportTabs
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onTabsReorder={handleTabsReorder}
          onTabEdit={handleTabEdit}
          onTabDelete={handleTabDelete}
          onTabAdd={handleTabAdd}
          isCustomizable={isCustomizable}
        />

        {/* Per-Tab Filters */}
        <TabSpecificFilters 
          tabId={activeTab} 
          filters={tabFilters[activeTab] || {}}
          onFilterChange={(filters) => {
            setTabFilters(prev => ({
              ...prev,
              [activeTab]: { ...prev[activeTab], ...filters }
            }))
          }}
        />

        {/* Record Count */}
        <div className="flex items-center space-x-2 text-sm text-slate-400">
          <Search className="h-4 w-4" />
          <span>Showing {getReportData().data.length} records for {tabs.find(t => t.id === activeTab)?.label || activeTab}</span>
        </div>

        {/* Customizable Report Table */}
        <CustomizableReportTable
          headers={customHeaders[activeTab] || []}
          data={getReportData().data}
          onHeadersReorder={(newHeaders) => handleHeadersReorder(activeTab, newHeaders)}
          onHeaderEdit={(index, newHeader) => handleHeaderEdit(activeTab, index, newHeader)}
          onHeaderDelete={(index) => handleHeaderDelete(activeTab, index)}
          onHeaderAdd={(header) => handleHeaderAdd(activeTab, header)}
          isCustomizable={isCustomizable}
        />



        {/* Summary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700/30 hover:border-cyan-500/40 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Records</p>
                <p className="text-2xl font-bold text-cyan-400">{getReportData().data.length}</p>
              </div>
              <FileText className="h-8 w-8 text-cyan-400/60" />
            </div>
          </div>

          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700/30 hover:border-green-500/40 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Report Type</p>
                <p className="text-lg font-semibold text-green-400 capitalize">{activeTab}</p>
              </div>
              <Calendar className="h-8 w-8 text-green-400/60" />
            </div>
          </div>

          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700/30 hover:border-orange-500/40 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Customization</p>
                <p className="text-lg font-semibold text-orange-400">{isCustomizable ? 'Active' : 'Disabled'}</p>
              </div>
              <Settings className="h-8 w-8 text-orange-400/60" />
            </div>
          </div>

          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700/30 hover:border-purple-500/40 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Export Ready</p>
                <p className="text-lg font-semibold text-purple-400">Available</p>
              </div>
              <Printer className="h-8 w-8 text-purple-400/60" />
            </div>
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}