import { useState } from 'react'
import { WaterSystemLayout } from '@/components/water-system/WaterSystemLayout'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  horizontalListSortingStrategy
} from '@dnd-kit/sortable'
import {
  useSortable
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Calendar, FileText, Download, Printer, Filter, Moon, Sun, Settings, Shield, Search, GripVertical, Edit3, Save, X, Plus, Trash2 } from 'lucide-react'

// Draggable Tab Component
interface DraggableTabProps {
  tab: { id: string; label: string; icon: any }
  activeTab: string
  onTabChange: (tab: string) => void
  isAdmin: boolean
}

function DraggableTab({ tab, activeTab, onTabChange, isAdmin }: DraggableTabProps) {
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

  const Icon = tab.icon

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`
        flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 
        hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 cursor-pointer
        ${activeTab === tab.id
          ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/30 border border-cyan-400/50'
          : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700/80 hover:text-cyan-300 border border-slate-600/50'
        }
        ${isDragging ? 'shadow-2xl shadow-cyan-500/50' : ''}
      `}
    >
      {isAdmin && (
        <div
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-cyan-300"
        >
          <GripVertical className="h-4 w-4" />
        </div>
      )}
      <div onClick={() => onTabChange(tab.id)} className="flex items-center space-x-2">
        <Icon className="h-4 w-4" />
        <span>{tab.label}</span>
      </div>
    </div>
  )
}

// Add New Tab Dialog Component
interface AddTabDialogProps {
  isOpen: boolean
  onClose: () => void
  onAddTab: (tab: { id: string; label: string; icon: any }) => void
}

function AddTabDialog({ isOpen, onClose, onAddTab }: AddTabDialogProps) {
  const [tabName, setTabName] = useState('')
  const [tabIcon, setTabIcon] = useState('FileText')

  const iconOptions = [
    { value: 'FileText', label: 'File Text', icon: FileText },
    { value: 'Calendar', label: 'Calendar', icon: Calendar },
    { value: 'Filter', label: 'Filter', icon: Filter },
    { value: 'Settings', label: 'Settings', icon: Settings },
    { value: 'Download', label: 'Download', icon: Download }
  ]

  const handleAdd = () => {
    if (tabName.trim()) {
      const selectedIcon = iconOptions.find(opt => opt.value === tabIcon)?.icon || FileText
      const newTab = {
        id: tabName.toLowerCase().replace(/\s+/g, '-'),
        label: tabName,
        icon: selectedIcon
      }
      onAddTab(newTab)
      setTabName('')
      setTabIcon('FileText')
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900 border-slate-700 text-white">
        <DialogHeader>
          <DialogTitle className="text-amber-300 flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Report Tab
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-cyan-300">Tab Name</label>
            <Input
              value={tabName}
              onChange={(e) => setTabName(e.target.value)}
              placeholder="Enter tab name (e.g., Custom Report)"
              className="bg-slate-800/70 border-slate-600/50 text-white"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-cyan-300">Icon</label>
            <Select value={tabIcon} onValueChange={setTabIcon}>
              <SelectTrigger className="bg-slate-800/70 border-slate-600/50 text-white">
                <SelectValue placeholder="Select Icon" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                {iconOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    <div className="flex items-center gap-2">
                      <option.icon className="h-4 w-4" />
                      {option.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button
              onClick={onClose}
              variant="outline"
              className="bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAdd}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Add Tab
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Report Tab Component with Drag and Drop
interface ReportTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
  isAdmin: boolean
  tabs: Array<{ id: string; label: string; icon: any }>
  onTabsReorder: (tabs: Array<{ id: string; label: string; icon: any }>) => void
  onAddTab: (tab: { id: string; label: string; icon: any }) => void
  onDeleteTab: (tabId: string) => void
}

function ReportTabs({ activeTab, onTabChange, isAdmin, tabs, onTabsReorder, onAddTab, onDeleteTab }: ReportTabsProps) {
  const [showAddDialog, setShowAddDialog] = useState(false)
  
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (active.id !== over?.id) {
      const oldIndex = tabs.findIndex((tab) => tab.id === active.id)
      const newIndex = tabs.findIndex((tab) => tab.id === over?.id)
      onTabsReorder(arrayMove(tabs, oldIndex, newIndex))
    }
  }

  const handleDeleteTab = (tabId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (tabs.length > 1) { // Prevent deleting all tabs
      onDeleteTab(tabId)
      if (activeTab === tabId) {
        // Switch to first remaining tab
        const remainingTabs = tabs.filter(tab => tab.id !== tabId)
        if (remainingTabs.length > 0) {
          onTabChange(remainingTabs[0].id)
        }
      }
    }
  }

  return (
    <div className="mb-6">
      {isAdmin && (
        <div className="mb-3 flex justify-between items-center">
          <div className="text-sm text-amber-300 flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span>Admin Mode: Drag tabs to reorder, click + to add new tab</span>
          </div>
          <Button
            onClick={() => setShowAddDialog(true)}
            className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-1"
            size="sm"
          >
            <Plus className="h-4 w-4" />
            Add Tab
          </Button>
        </div>
      )}
      <DndContext 
        sensors={sensors} 
        collisionDetection={closestCenter} 
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={tabs.map(tab => tab.id)} strategy={horizontalListSortingStrategy}>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <div key={tab.id} className="relative group">
                <DraggableTab
                  tab={tab}
                  activeTab={activeTab}
                  onTabChange={onTabChange}
                  isAdmin={isAdmin}
                />
                {isAdmin && tabs.length > 1 && (
                  <Button
                    onClick={(e) => handleDeleteTab(tab.id, e)}
                    className="absolute -top-2 -right-2 h-6 w-6 p-0 bg-red-600 hover:bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                    size="sm"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </SortableContext>
      </DndContext>
      
      <AddTabDialog
        isOpen={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        onAddTab={onAddTab}
      />
    </div>
  )
}

// Report Filters Component
interface ReportFiltersProps {
  filters: {
    dateRange: { start: string; end: string }
    product: string
    batch: string
    shift: string
  }
  onFilterChange: (filters: any) => void
}

function ReportFilters({ filters, onFilterChange }: ReportFiltersProps) {
  const handleViewReport = () => {
    // This could trigger data refresh or other actions in the future
    console.log('Applying filters:', filters)
  }

  return (
    <div className="bg-gradient-to-r from-slate-900/80 to-slate-800/80 backdrop-blur-sm p-6 rounded-xl border border-slate-600/50 shadow-2xl mb-6">
      <div className="flex items-center mb-4">
        <Filter className="h-5 w-5 text-cyan-400 mr-2" />
        <h3 className="text-lg font-semibold text-white">Report Filters</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <div className="space-y-2">
          <label className="text-sm font-medium text-cyan-300">Start Date</label>
          <Input
            type="date"
            value={filters.dateRange.start}
            onChange={(e) => onFilterChange({
              ...filters,
              dateRange: { ...filters.dateRange, start: e.target.value }
            })}
            className="bg-slate-800/70 border-slate-600/50 text-white hover:border-cyan-400/50 focus:border-cyan-400 transition-colors"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-cyan-300">End Date</label>
          <Input
            type="date"
            value={filters.dateRange.end}
            onChange={(e) => onFilterChange({
              ...filters,
              dateRange: { ...filters.dateRange, end: e.target.value }
            })}
            className="bg-slate-800/70 border-slate-600/50 text-white hover:border-cyan-400/50 focus:border-cyan-400 transition-colors"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-cyan-300">Product</label>
          <Select value={filters.product} onValueChange={(value) => onFilterChange({ ...filters, product: value })}>
            <SelectTrigger className="bg-slate-800/70 border-slate-600/50 text-white hover:border-cyan-400/50">
              <SelectValue placeholder="Select Product" />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-600">
              <SelectItem value="water-treatment-a">Water Treatment A</SelectItem>
              <SelectItem value="water-treatment-b">Water Treatment B</SelectItem>
              <SelectItem value="filtration-system">Filtration System</SelectItem>
              <SelectItem value="chemical-dosing">Chemical Dosing</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-cyan-300">Batch</label>
          <Select value={filters.batch} onValueChange={(value) => onFilterChange({ ...filters, batch: value })}>
            <SelectTrigger className="bg-slate-800/70 border-slate-600/50 text-white hover:border-cyan-400/50">
              <SelectValue placeholder="Select Batch" />
            </SelectTrigger>
            <SelectContent className="bg-slate-800 border-slate-600">
              <SelectItem value="batch-001">BATCH-001</SelectItem>
              <SelectItem value="batch-002">BATCH-002</SelectItem>
              <SelectItem value="batch-003">BATCH-003</SelectItem>
              <SelectItem value="batch-004">BATCH-004</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-cyan-300">Shift</label>
          <div className="flex gap-2">
            <Select value={filters.shift} onValueChange={(value) => onFilterChange({ ...filters, shift: value })}>
              <SelectTrigger className="bg-slate-800/70 border-slate-600/50 text-white hover:border-cyan-400/50">
                <SelectValue placeholder="Select Shift" />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-600">
                <SelectItem value="morning">Morning (6AM-2PM)</SelectItem>
                <SelectItem value="afternoon">Afternoon (2PM-10PM)</SelectItem>
                <SelectItem value="night">Night (10PM-6AM)</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={handleViewReport}
              className="
                bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500
                text-white font-semibold px-6 py-2 rounded-lg transition-all duration-300
                hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25
                border border-cyan-400/30 hover:border-cyan-300/50
                flex items-center gap-2 whitespace-nowrap
              "
            >
              <Search className="h-4 w-4" />
              View Report
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Export Buttons Component
interface ExportButtonsProps {
  onPrint: () => void
  onExportCSV: () => void
}

function ExportButtons({ onPrint, onExportCSV }: ExportButtonsProps) {
  return (
    <div className="flex justify-end gap-3 mb-6">
      <Button
        onClick={onPrint}
        className="
          bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500
          text-white font-medium px-6 py-3 rounded-lg transition-all duration-300
          hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/25
          border border-emerald-400/30 hover:border-emerald-300/50
        "
      >
        <Printer className="h-4 w-4 mr-2" />
        Print Report
      </Button>
      
      <Button
        onClick={onExportCSV}
        className="
          bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500
          text-white font-medium px-6 py-3 rounded-lg transition-all duration-300
          hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25
          border border-purple-400/30 hover:border-purple-300/50
        "
      >
        <Download className="h-4 w-4 mr-2" />
        Export to CSV
      </Button>
    </div>
  )
}

// Admin Column Value Editor Component
interface ColumnValueEditorProps {
  column: string
  currentValues: string[]
  onValuesChange: (column: string, values: string[]) => void
}

function ColumnValueEditor({ column, currentValues, onValuesChange }: ColumnValueEditorProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [tempValues, setTempValues] = useState(currentValues.join('\n'))

  const handleSave = () => {
    const newValues = tempValues.split('\n').filter(v => v.trim() !== '')
    onValuesChange(column, newValues)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setTempValues(currentValues.join('\n'))
    setIsEditing(false)
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-cyan-300">{column}</label>
        <Button
          onClick={() => setIsEditing(!isEditing)}
          variant="outline"
          size="sm"
          className="bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"
        >
          <Edit3 className="h-3 w-3" />
        </Button>
      </div>
      
      {isEditing ? (
        <div className="space-y-2">
          <Textarea
            value={tempValues}
            onChange={(e) => setTempValues(e.target.value)}
            placeholder="Enter values (one per line)"
            className="bg-slate-800/70 border-slate-600/50 text-white min-h-[100px]"
          />
          <div className="flex gap-2">
            <Button
              onClick={handleSave}
              size="sm"
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              <Save className="h-3 w-3 mr-1" />
              Save
            </Button>
            <Button
              onClick={handleCancel}
              variant="outline"
              size="sm"
              className="bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              <X className="h-3 w-3 mr-1" />
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="bg-slate-800/50 p-2 rounded border border-slate-600/50 min-h-[60px]">
          <div className="text-xs text-slate-400 mb-1">Current values ({currentValues.length}):</div>
          <div className="text-sm text-slate-300 max-h-16 overflow-y-auto">
            {currentValues.length > 0 ? currentValues.join(', ') : 'No values set'}
          </div>
        </div>
      )}
    </div>
  )
}

// Add New Column Dialog Component
interface AddColumnDialogProps {
  isOpen: boolean
  onClose: () => void
  onAddColumn: (column: string) => void
  existingColumns: string[]
}

function AddColumnDialog({ isOpen, onClose, onAddColumn, existingColumns }: AddColumnDialogProps) {
  const [columnName, setColumnName] = useState('')

  const handleAdd = () => {
    if (columnName.trim() && !existingColumns.includes(columnName.trim())) {
      onAddColumn(columnName.trim())
      setColumnName('')
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-900 border-slate-700 text-white">
        <DialogHeader>
          <DialogTitle className="text-amber-300 flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Column
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-cyan-300">Column Name</label>
            <Input
              value={columnName}
              onChange={(e) => setColumnName(e.target.value)}
              placeholder="Enter column name (e.g., Custom Field)"
              className="bg-slate-800/70 border-slate-600/50 text-white"
            />
            {existingColumns.includes(columnName.trim()) && columnName.trim() && (
              <p className="text-red-400 text-xs">Column already exists</p>
            )}
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button
              onClick={onClose}
              variant="outline"
              className="bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAdd}
              disabled={!columnName.trim() || existingColumns.includes(columnName.trim())}
              className="bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
            >
              Add Column
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Admin Column Configuration Component
interface AdminColumnConfigProps {
  reportType: string
  availableColumns: string[]
  visibleColumns: string[]
  onColumnToggle: (columns: string[]) => void
  isAdmin: boolean
  columnValues: Record<string, string[]>
  onColumnValuesChange: (column: string, values: string[]) => void
  onAddColumn: (column: string) => void
  onDeleteColumn: (column: string) => void
  customColumns: string[]
}

function AdminColumnConfig({ 
  reportType, 
  availableColumns, 
  visibleColumns, 
  onColumnToggle, 
  isAdmin,
  columnValues,
  onColumnValuesChange,
  onAddColumn,
  onDeleteColumn,
  customColumns
}: AdminColumnConfigProps) {
  const [showAddColumnDialog, setShowAddColumnDialog] = useState(false)
  
  if (!isAdmin) return null

  const batchRelatedColumns = availableColumns.filter(col => 
    ['batch', 'product', 'material', 'supplier', 'operator'].some(keyword => 
      col.toLowerCase().includes(keyword.toLowerCase())
    )
  )

  const handleDeleteColumn = (column: string) => {
    if (customColumns.includes(column)) {
      onDeleteColumn(column)
      // Remove from visible columns if present
      if (visibleColumns.includes(column)) {
        onColumnToggle(visibleColumns.filter(col => col !== column))
      }
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="
            bg-slate-800/70 border-slate-600/50 text-amber-300 hover:text-amber-200
            hover:bg-slate-700/80 hover:border-amber-400/50 transition-all duration-300
            flex items-center gap-2
          "
        >
          <Shield className="h-4 w-4" />
          Admin: Configure Columns
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-3xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-amber-300 flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Admin Column Configuration - {reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Column Management */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-lg font-semibold text-white">Column Management</h4>
              <Button
                onClick={() => setShowAddColumnDialog(true)}
                className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-1"
                size="sm"
              >
                <Plus className="h-4 w-4" />
                Add Column
              </Button>
            </div>
            <p className="text-slate-400 text-sm mb-4">
              Select which columns are visible and manage custom columns:
            </p>
            <div className="grid grid-cols-2 gap-3 max-h-60 overflow-y-auto">
              {availableColumns.map((column) => (
                <div key={column} className="flex items-center justify-between space-x-3 p-2 rounded bg-slate-800/30">
                  <div className="flex items-center space-x-3 flex-1">
                    <Checkbox
                      id={column}
                      checked={visibleColumns.includes(column)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          onColumnToggle([...visibleColumns, column])
                        } else {
                          onColumnToggle(visibleColumns.filter(col => col !== column))
                        }
                      }}
                      className="border-slate-600 data-[state=checked]:bg-cyan-600 data-[state=checked]:border-cyan-600"
                    />
                    <label 
                      htmlFor={column} 
                      className="text-sm text-slate-300 hover:text-white cursor-pointer flex-1"
                    >
                      {column}
                      {customColumns.includes(column) && (
                        <span className="ml-2 text-xs text-green-400">(Custom)</span>
                      )}
                    </label>
                  </div>
                  {customColumns.includes(column) && (
                    <Button
                      onClick={() => handleDeleteColumn(column)}
                      size="sm"
                      className="h-6 w-6 p-0 bg-red-600 hover:bg-red-700"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2 pt-4 border-t border-slate-700">
              <Button
                onClick={() => onColumnToggle(availableColumns)}
                variant="outline"
                size="sm"
                className="bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Select All
              </Button>
              <Button
                onClick={() => onColumnToggle([])}
                variant="outline"
                size="sm"
                className="bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"
              >
                Clear All
              </Button>
            </div>
          </div>

          {/* Column Value Configuration for Batch-Related Columns */}
          {batchRelatedColumns.length > 0 && (
            <div>
              <h4 className="text-lg font-semibold text-white mb-3">Batch-Related Column Values</h4>
              <p className="text-slate-400 text-sm mb-4">
                Configure custom values for batch-related columns. These values will be used in dropdown selectors and data generation:
              </p>
              <div className="space-y-4 max-h-60 overflow-y-auto">
                {batchRelatedColumns.map((column) => (
                  <ColumnValueEditor
                    key={column}
                    column={column}
                    currentValues={columnValues[column] || []}
                    onValuesChange={onColumnValuesChange}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
      
      <AddColumnDialog
        isOpen={showAddColumnDialog}
        onClose={() => setShowAddColumnDialog(false)}
        onAddColumn={onAddColumn}
        existingColumns={availableColumns}
      />
    </Dialog>
  )
}



// Editable Cell Component
interface EditableCellProps {
  value: string
  onSave: (newValue: string) => void
  isAdmin: boolean
  isEditable?: boolean
}

function EditableCell({ value, onSave, isAdmin, isEditable = true }: EditableCellProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [tempValue, setTempValue] = useState(value)

  const handleSave = () => {
    onSave(tempValue)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setTempValue(value)
    setIsEditing(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave()
    } else if (e.key === 'Escape') {
      handleCancel()
    }
  }

  if (!isAdmin || !isEditable) {
    return <span>{value || '-'}</span>
  }

  return (
    <div className="group relative">
      {isEditing ? (
        <div className="flex items-center gap-1">
          <Input
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onKeyDown={handleKeyPress}
            className="h-8 text-xs bg-slate-700 border-slate-600 text-white"
            autoFocus
          />
          <Button
            onClick={handleSave}
            size="sm"
            className="h-6 w-6 p-0 bg-green-600 hover:bg-green-700"
          >
            <Save className="h-3 w-3" />
          </Button>
          <Button
            onClick={handleCancel}
            size="sm"
            className="h-6 w-6 p-0 bg-red-600 hover:bg-red-700"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      ) : (
        <div 
          onClick={() => setIsEditing(true)}
          className="cursor-pointer hover:bg-slate-600/30 rounded px-1 py-0.5 transition-colors flex items-center gap-1"
        >
          <span>{value || '-'}</span>
          <Edit3 className="h-3 w-3 opacity-0 group-hover:opacity-50 transition-opacity" />
        </div>
      )}
    </div>
  )
}

// Report Table Component
interface ReportTableProps {
  data: any[]
  columns: string[]
  title: string
  reportType: string
  isAdmin: boolean
  columnValues: Record<string, string[]>
  onColumnValuesChange: (column: string, values: string[]) => void
  onDataChange?: (newData: any[]) => void
  customColumns: string[]
  availableColumns: string[]
  onAddColumn: (column: string) => void
  onDeleteColumn: (column: string) => void
}

function ReportTable({ 
  data, 
  columns, 
  title, 
  reportType, 
  isAdmin, 
  columnValues, 
  onColumnValuesChange, 
  onDataChange,
  customColumns = [],
  availableColumns,
  onAddColumn,
  onDeleteColumn
}: ReportTableProps) {
  const [visibleColumns, setVisibleColumns] = useState(columns)
  const [tableData, setTableData] = useState(data)

  // Define which columns are editable
  const getEditableColumns = (type: string) => {
    switch (type) {
      case 'detailed':
        return ['Batch ID', 'Product', 'Yield', 'Operator', 'Notes', 'Temperature', 'Pressure', 'pH Level', ...customColumns]
      case 'material':
        return ['Material', 'Consumed', 'Unit Cost', 'Total Cost', 'Supplier', 'Quality Grade', 'Storage Location', ...customColumns]
      default:
        return customColumns
    }
  }

  const editableColumns = getEditableColumns(reportType)
  const displayColumns = isAdmin ? visibleColumns : columns

  const handleCellSave = (rowIndex: number, column: string, newValue: string) => {
    const newData = [...tableData]
    const columnKey = column.toLowerCase().replace(/\s+/g, '_')
    newData[rowIndex] = { ...newData[rowIndex], [columnKey]: newValue }
    setTableData(newData)
    if (onDataChange) {
      onDataChange(newData)
    }
  }

  // Update table data when prop data changes
  useState(() => {
    setTableData(data)
  }, [data])

  return (
    <div className="space-y-4">
      {/* Admin Controls */}
      {isAdmin && (
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-amber-300">
              <Shield className="h-4 w-4" />
              <span className="text-sm font-medium">Admin Mode Active</span>
            </div>
            <div className="text-xs text-slate-400">
              Click any editable cell to modify data
            </div>
          </div>
          <AdminColumnConfig
            reportType={reportType}
            availableColumns={availableColumns}
            visibleColumns={visibleColumns}
            onColumnToggle={setVisibleColumns}
            isAdmin={isAdmin}
            columnValues={columnValues}
            onColumnValuesChange={onColumnValuesChange}
            onAddColumn={onAddColumn}
            onDeleteColumn={onDeleteColumn}
            customColumns={customColumns}
          />
        </div>
      )}

      <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-600/50 shadow-2xl overflow-hidden">
        {/* Table Header */}
        <div className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 px-6 py-4 border-b border-slate-600/50">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-bold text-white">{title}</h3>
              <p className="text-slate-400 text-sm mt-1">
                Showing {tableData.length} records
                {isAdmin && editableColumns.length > 0 && (
                  <span className="ml-2 text-amber-300">• {editableColumns.length} editable columns</span>
                )}
                {isAdmin && customColumns.length > 0 && (
                  <span className="ml-2 text-green-400">• {customColumns.length} custom columns</span>
                )}
              </p>
            </div>
            {isAdmin && (
              <div className="text-xs text-amber-300 bg-amber-900/20 px-2 py-1 rounded border border-amber-700/30">
                Admin View: {displayColumns.length}/{availableColumns.length} columns
              </div>
            )}
          </div>
        </div>
        
        {/* Scrollable Table */}
        <div className="overflow-x-auto max-h-96">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 sticky top-0">
              <tr>
                {displayColumns.map((column, index) => (
                  <th
                    key={index}
                    className={`
                      px-6 py-4 text-left text-sm font-semibold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/30
                      ${isAdmin && editableColumns.includes(column) ? 'bg-amber-900/20' : ''}
                      ${customColumns.includes(column) ? 'bg-green-900/20' : ''}
                    `}
                  >
                    {column}
                    {isAdmin && editableColumns.includes(column) && (
                      <Edit3 className="h-3 w-3 inline ml-1 opacity-60" />
                    )}
                    {customColumns.includes(column) && (
                      <Plus className="h-3 w-3 inline ml-1 opacity-60 text-green-400" />
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={`
                    transition-all duration-200 hover:bg-slate-700/50 hover:shadow-lg hover:shadow-cyan-500/10
                    ${rowIndex % 2 === 0 ? 'bg-slate-800/30' : 'bg-slate-700/30'}
                    border-b border-slate-700/50 hover:border-cyan-500/30
                  `}
                >
                  {displayColumns.map((column, colIndex) => (
                    <td
                      key={colIndex}
                      className={`
                        px-6 py-4 text-sm text-slate-300 hover:text-white transition-colors
                        ${isAdmin && editableColumns.includes(column) ? 'bg-amber-900/10' : ''}
                        ${customColumns.includes(column) ? 'bg-green-900/10' : ''}
                      `}
                    >
                      <EditableCell
                        value={row[column.toLowerCase().replace(/\s+/g, '_')] || ''}
                        onSave={(newValue) => handleCellSave(rowIndex, column, newValue)}
                        isAdmin={isAdmin}
                        isEditable={editableColumns.includes(column)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

// Dark Mode Toggle Component
function DarkModeToggle() {
  const [isDark, setIsDark] = useState(true)
  
  return (
    <Button
      onClick={() => setIsDark(!isDark)}
      variant="outline"
      size="sm"
      className="
        bg-slate-800/70 border-slate-600/50 text-slate-300 hover:text-white
        hover:bg-slate-700/80 hover:border-cyan-400/50 transition-all duration-300
      "
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  )
}



// Mock Data Generator
const generateMockData = (type: string, columnValues?: Record<string, string[]>) => {
  const facilities = ['Riyadh Central', 'Jeddah West', 'Dammam East', 'Medina North', 'Mecca South']
  const products = columnValues?.['Product'] || ['Water Treatment A', 'Water Treatment B', 'Filtration System', 'Chemical Dosing']
  const batches = columnValues?.['Batch ID'] || ['BATCH-001', 'BATCH-002', 'BATCH-003', 'BATCH-004']
  const materials = columnValues?.['Material'] || ['Chlorine', 'Coagulant', 'pH Buffer', 'Flocculant', 'Carbon Filter']
  const suppliers = columnValues?.['Supplier'] || ['ChemCorp', 'AquaSupply', 'WaterTech']
  const operators = columnValues?.['Operator'] || ['Operator 1', 'Operator 2', 'Operator 3']
  
  switch (type) {
    case 'daily':
      return Array.from({ length: 12 }, (_, i) => ({
        time: `${String(i + 6).padStart(2, '0')}:00`,
        facility: facilities[i % facilities.length],
        production: `${(2000 + Math.random() * 1000).toFixed(0)} L/hr`,
        quality: `${(95 + Math.random() * 4).toFixed(1)}%`,
        energy: `${(150 + Math.random() * 50).toFixed(0)} kWh`,
        efficiency: `${(85 + Math.random() * 10).toFixed(1)}%`,
        status: Math.random() > 0.8 ? 'Warning' : 'Normal'
      }))
    
    case 'weekly':
      return Array.from({ length: 7 }, (_, i) => {
        const date = new Date()
        date.setDate(date.getDate() - (6 - i))
        return {
          date: date.toLocaleDateString(),
          facility: facilities[i % facilities.length],
          total_production: `${(50000 + Math.random() * 20000).toFixed(0)} L`,
          avg_quality: `${(94 + Math.random() * 5).toFixed(1)}%`,
          total_energy: `${(3500 + Math.random() * 1000).toFixed(0)} kWh`,
          downtime: `${(Math.random() * 4).toFixed(1)} hrs`,
          efficiency: `${(88 + Math.random() * 10).toFixed(1)}%`
        }
      })
    
    case 'monthly':
      return Array.from({ length: 12 }, (_, i) => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        return {
          month: months[i],
          facility: facilities[i % facilities.length],
          production: `${(1.5 + Math.random() * 0.8).toFixed(1)}M L`,
          quality: `${(92 + Math.random() * 6).toFixed(1)}%`,
          energy: `${(100 + Math.random() * 40).toFixed(0)}K kWh`,
          cost: `$${(50000 + Math.random() * 30000).toFixed(0)}`,
          efficiency: `${(87 + Math.random() * 12).toFixed(1)}%`
        }
      })
    
    case 'detailed':
      return facilities.flatMap(facility =>
        Array.from({ length: 3 }, (_, i) => ({
          facility,
          batch_id: batches[i % batches.length],
          product: products[i % products.length],
          start_time: new Date(Date.now() - Math.random() * 86400000).toLocaleTimeString(),
          end_time: new Date(Date.now() - Math.random() * 43200000).toLocaleTimeString(),
          yield: `${(85 + Math.random() * 12).toFixed(1)}%`,
          operator: operators[i % operators.length],
          notes: Math.random() > 0.7 ? 'Quality check required' : 'Completed successfully',
          temperature: `${(75 + Math.random() * 10).toFixed(1)}°C`,
          pressure: `${(2.1 + Math.random() * 0.8).toFixed(1)} bar`,
          ph_level: `${(6.8 + Math.random() * 0.4).toFixed(1)}`
        }))
      )
    
    case 'material':
      return materials.map((material, index) => ({
        material,
        consumed: `${(100 + Math.random() * 400).toFixed(0)} kg`,
        unit_cost: `$${(2 + Math.random() * 8).toFixed(2)}/kg`,
        total_cost: `$${(500 + Math.random() * 2000).toFixed(2)}`,
        supplier: suppliers[index % suppliers.length],
        delivery_date: new Date(Date.now() - Math.random() * 2592000000).toLocaleDateString(),
        batch_number: batches[Math.floor(Math.random() * batches.length)],
        quality_grade: ['A+', 'A', 'B+', 'B'][Math.floor(Math.random() * 4)],
        storage_location: ['Warehouse A', 'Warehouse B', 'Cold Storage'][Math.floor(Math.random() * 3)],
        expiry_date: new Date(Date.now() + Math.random() * 31536000000).toLocaleDateString()
      }))
    
    default:
      return []
  }
}

// Column definitions for each report type
const getColumns = (type: string) => {
  switch (type) {
    case 'daily':
      return ['Time', 'Facility', 'Production', 'Quality', 'Energy', 'Efficiency', 'Status']
    case 'weekly':
      return ['Date', 'Facility', 'Total Production', 'Avg Quality', 'Total Energy', 'Downtime', 'Efficiency']
    case 'monthly':
      return ['Month', 'Facility', 'Production', 'Quality', 'Energy', 'Cost', 'Efficiency']
    case 'detailed':
      return ['Facility', 'Batch ID', 'Product', 'Start Time', 'End Time', 'Yield', 'Operator', 'Notes']
    case 'material':
      return ['Material', 'Consumed', 'Unit Cost', 'Total Cost', 'Supplier', 'Delivery Date', 'Batch Number']
    default:
      return []
  }
}

// Main Reports Component
export function Reports() {
  const [activeTab, setActiveTab] = useState('daily')
  const [isAdmin, setIsAdmin] = useState(true) // For demo purposes, set to true
  const [isCustomizeMode, setIsCustomizeMode] = useState(false) // New customization mode
  const [filters, setFilters] = useState({
    dateRange: {
      start: new Date().toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0]
    },
    product: '',
    batch: '',
    shift: ''
  })

  // Default tabs configuration
  const [tabs, setTabs] = useState([
    { id: 'daily', label: 'Daily Report', icon: Calendar },
    { id: 'weekly', label: 'Weekly Report', icon: Calendar },
    { id: 'monthly', label: 'Monthly Report', icon: Calendar },
    { id: 'detailed', label: 'Detailed Report', icon: FileText },
    { id: 'material', label: 'Material Consumption Report', icon: Filter }
  ])

  // Saved state for tabs and columns
  const [savedTabs, setSavedTabs] = useState(tabs)
  const [savedCustomColumns, setSavedCustomColumns] = useState<Record<string, string[]>>({
    daily: [],
    weekly: [],
    monthly: [],
    detailed: [],
    material: []
  })
  const [savedColumnValues, setSavedColumnValues] = useState<Record<string, string[]>>({
    'Batch ID': ['BATCH-001', 'BATCH-002', 'BATCH-003', 'BATCH-004'],
    'Product': ['Water Treatment A', 'Water Treatment B', 'Filtration System', 'Chemical Dosing'],
    'Material': ['Chlorine', 'Coagulant', 'pH Buffer', 'Flocculant', 'Carbon Filter'],
    'Supplier': ['ChemCorp', 'AquaSupply', 'WaterTech', 'PureTech Solutions'],
    'Operator': ['Operator 1', 'Operator 2', 'Operator 3', 'Operator 4']
  })

  // Working state (editable during customize mode)
  const [customColumns, setCustomColumns] = useState(savedCustomColumns)
  const [columnValues, setColumnValues] = useState(savedColumnValues)

  // Customization mode handlers
  const handleEnterCustomizeMode = () => {
    setIsCustomizeMode(true)
  }

  const handleSaveCustomizations = () => {
    setSavedTabs([...tabs])
    setSavedCustomColumns({ ...customColumns })
    setSavedColumnValues({ ...columnValues })
    setIsCustomizeMode(false)
  }

  const handleCancelCustomizations = () => {
    setTabs([...savedTabs])
    setCustomColumns({ ...savedCustomColumns })
    setColumnValues({ ...savedColumnValues })
    setIsCustomizeMode(false)
  }

  const handleTabsReorder = (newTabs: Array<{ id: string; label: string; icon: any }>) => {
    if (isCustomizeMode) {
      setTabs(newTabs)
    }
  }

  const handleAddTab = (newTab: { id: string; label: string; icon: any }) => {
    if (isCustomizeMode) {
      setTabs(prev => [...prev, newTab])
      setCustomColumns(prev => ({ ...prev, [newTab.id]: [] }))
    }
  }

  const handleDeleteTab = (tabId: string) => {
    if (isCustomizeMode) {
      setTabs(prev => prev.filter(tab => tab.id !== tabId))
      setCustomColumns(prev => {
        const { [tabId]: deleted, ...rest } = prev
        return rest
      })
    }
  }

  const handleAddColumn = (column: string) => {
    if (isCustomizeMode) {
      setCustomColumns(prev => ({
        ...prev,
        [activeTab]: [...(prev[activeTab] || []), column]
      }))
    }
  }

  const handleDeleteColumn = (column: string) => {
    if (isCustomizeMode) {
      setCustomColumns(prev => ({
        ...prev,
        [activeTab]: (prev[activeTab] || []).filter(col => col !== column)
      }))
    }
  }

  const handleColumnValuesChange = (column: string, values: string[]) => {
    if (isCustomizeMode) {
      setColumnValues(prev => ({
        ...prev,
        [column]: values
      }))
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleExportCSV = () => {
    const data = generateMockData(activeTab, columnValues)
    const columns = getAllColumns(activeTab)
    
    const csvContent = "data:text/csv;charset=utf-8," + 
      columns.join(',') + '\n' +
      data.map(row => 
        columns.map(col => 
          row[col.toLowerCase().replace(/\s+/g, '_')] || ''
        ).join(',')
      ).join('\n')
    
    const encodedUri = encodeURI(csvContent)
    const link = document.createElement("a")
    link.setAttribute("href", encodedUri)
    link.setAttribute("download", `${activeTab}-report-${new Date().toISOString().split('T')[0]}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getReportTitle = (type: string) => {
    const tabConfig = tabs.find(tab => tab.id === type)
    if (tabConfig) {
      return `${tabConfig.label} Analysis`
    }
    const titles: Record<string, string> = {
      daily: 'Daily Production Report',
      weekly: 'Weekly Performance Summary',
      monthly: 'Monthly Operations Overview',
      detailed: 'Detailed Batch Analysis',
      material: 'Material Consumption Report'
    }
    return titles[type] || 'Custom Report'
  }

  // Get all available columns including custom ones
  const getAllColumns = (type: string) => {
    const baseColumns = getColumns(type)
    const customCols = customColumns[type] || []
    switch (type) {
      case 'detailed':
        return [...baseColumns, 'Temperature', 'Pressure', 'pH Level', ...customCols]
      case 'material':
        return [...baseColumns, 'Quality Grade', 'Storage Location', 'Expiry Date', ...customCols]
      default:
        return [...baseColumns, ...customCols]
    }
  }

  return (
    <WaterSystemLayout 
      title="Fakieh Reports" 
      subtitle="Advanced production reporting and analytics dashboard"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 opacity-50 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent_50%)] pointer-events-none" />
      
      <div className="relative space-y-8">
        {/* Header with Admin Toggle and Dark Mode Toggle */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Production Reports
            </h1>
            <p className="text-slate-400 mt-2">Comprehensive facility monitoring and analysis</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Customization Mode Controls */}
            {isAdmin && !isCustomizeMode && (
              <Button
                onClick={handleEnterCustomizeMode}
                className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
              >
                <Settings className="h-4 w-4" />
                Customize
              </Button>
            )}
            
            {isCustomizeMode && (
              <div className="flex items-center gap-2">
                <div className="text-sm text-amber-300 bg-amber-900/20 px-3 py-1 rounded border border-amber-700/30">
                  Customization Mode Active
                </div>
                <Button
                  onClick={handleSaveCustomizations}
                  className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-1"
                  size="sm"
                >
                  <Save className="h-4 w-4" />
                  Save
                </Button>
                <Button
                  onClick={handleCancelCustomizations}
                  variant="outline"
                  className="bg-slate-800 border-slate-600 text-slate-300 hover:bg-slate-700"
                  size="sm"
                >
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
              </div>
            )}

            <Button
              onClick={() => setIsAdmin(!isAdmin)}
              variant="outline"
              className={`
                transition-all duration-300 flex items-center gap-2
                ${isAdmin 
                  ? 'bg-amber-900/30 border-amber-600/50 text-amber-300 hover:bg-amber-800/40' 
                  : 'bg-slate-800/70 border-slate-600/50 text-slate-300 hover:bg-slate-700/80'
                }
              `}
            >
              <Shield className="h-4 w-4" />
              {isAdmin ? 'Admin Mode' : 'User Mode'}
            </Button>
            <DarkModeToggle />
          </div>
        </div>

        {/* Report Navigation Tabs */}
        <ReportTabs 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
          isAdmin={isCustomizeMode}
          tabs={tabs}
          onTabsReorder={handleTabsReorder}
          onAddTab={handleAddTab}
          onDeleteTab={handleDeleteTab}
        />

        {/* Filters Section */}
        <ReportFilters filters={filters} onFilterChange={setFilters} />

        {/* Export Buttons */}
        <ExportButtons onPrint={handlePrint} onExportCSV={handleExportCSV} />

        {/* Report Table */}
        <ReportTable
          data={generateMockData(activeTab, columnValues)}
          columns={getColumns(activeTab)}
          title={getReportTitle(activeTab)}
          reportType={activeTab}
          isAdmin={isCustomizeMode}
          columnValues={columnValues}
          onColumnValuesChange={handleColumnValuesChange}
          onDataChange={(newData) => {
            // Handle data changes if needed
            console.log('Table data updated:', newData)
          }}
          customColumns={customColumns[activeTab] || []}
          availableColumns={getAllColumns(activeTab)}
          onAddColumn={handleAddColumn}
          onDeleteColumn={handleDeleteColumn}
        />

        {/* Footer Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 backdrop-blur-sm p-6 rounded-xl border border-slate-600/50 hover:border-cyan-400/50 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-400 text-sm">Total Records</p>
                <p className="text-2xl font-bold text-cyan-400">{generateMockData(activeTab).length}</p>
              </div>
              <FileText className="h-8 w-8 text-cyan-400/60" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 backdrop-blur-sm p-6 rounded-xl border border-slate-600/50 hover:border-emerald-400/50 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-400 text-sm">Active Facilities</p>
                <p className="text-2xl font-bold text-emerald-400">5</p>
              </div>
              <Calendar className="h-8 w-8 text-emerald-400/60" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 backdrop-blur-sm p-6 rounded-xl border border-slate-600/50 hover:border-purple-400/50 transition-all duration-300">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-400 text-sm">Report Type</p>
                <p className="text-2xl font-bold text-purple-400 capitalize">{activeTab}</p>
              </div>
              <Filter className="h-8 w-8 text-purple-400/60" />
            </div>
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}