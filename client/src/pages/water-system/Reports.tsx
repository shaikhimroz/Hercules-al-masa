import { useState } from 'react'
import { WaterSystemLayout } from '@/components/water-system/WaterSystemLayout'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Calendar, FileText, Download, Printer, Filter, Moon, Sun } from 'lucide-react'

// Report Tab Component
interface ReportTabsProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

function ReportTabs({ activeTab, onTabChange }: ReportTabsProps) {
  const tabs = [
    { id: 'daily', label: 'Daily Report', icon: Calendar },
    { id: 'weekly', label: 'Weekly Report', icon: Calendar },
    { id: 'monthly', label: 'Monthly Report', icon: Calendar },
    { id: 'detailed', label: 'Detailed Report', icon: FileText },
    { id: 'material', label: 'Material Consumption Report', icon: Filter }
  ]

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {tabs.map((tab) => {
        const Icon = tab.icon
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 
              hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25
              ${activeTab === tab.id
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/30 border border-cyan-400/50'
                : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700/80 hover:text-cyan-300 border border-slate-600/50'
              }
            `}
          >
            <Icon className="h-4 w-4" />
            <span>{tab.label}</span>
          </button>
        )
      })}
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
  return (
    <div className="bg-gradient-to-r from-slate-900/80 to-slate-800/80 backdrop-blur-sm p-6 rounded-xl border border-slate-600/50 shadow-2xl mb-6">
      <div className="flex items-center mb-4">
        <Filter className="h-5 w-5 text-cyan-400 mr-2" />
        <h3 className="text-lg font-semibold text-white">Report Filters</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
    <div className="flex gap-3 mb-6">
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

// Report Table Component
interface ReportTableProps {
  data: any[]
  columns: string[]
  title: string
}

function ReportTable({ data, columns, title }: ReportTableProps) {
  return (
    <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-600/50 shadow-2xl overflow-hidden">
      {/* Table Header */}
      <div className="bg-gradient-to-r from-slate-800/80 to-slate-700/80 px-6 py-4 border-b border-slate-600/50">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-slate-400 text-sm mt-1">Showing {data.length} records</p>
      </div>
      
      {/* Scrollable Table */}
      <div className="overflow-x-auto max-h-96">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 sticky top-0">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="px-6 py-4 text-left text-sm font-semibold text-cyan-300 uppercase tracking-wider border-b border-cyan-500/30"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`
                  transition-all duration-200 hover:bg-slate-700/50 hover:shadow-lg hover:shadow-cyan-500/10
                  ${rowIndex % 2 === 0 ? 'bg-slate-800/30' : 'bg-slate-700/30'}
                  border-b border-slate-700/50 hover:border-cyan-500/30
                `}
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-6 py-4 text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {row[column.toLowerCase().replace(/\s+/g, '_')] || '-'}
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
const generateMockData = (type: string) => {
  const facilities = ['Riyadh Central', 'Jeddah West', 'Dammam East', 'Medina North', 'Mecca South']
  const products = ['Water Treatment A', 'Water Treatment B', 'Filtration System', 'Chemical Dosing']
  const batches = ['BATCH-001', 'BATCH-002', 'BATCH-003', 'BATCH-004']
  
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
          operator: `Operator ${i + 1}`,
          notes: Math.random() > 0.7 ? 'Quality check required' : 'Completed successfully'
        }))
      )
    
    case 'material':
      const materials = ['Chlorine', 'Coagulant', 'pH Buffer', 'Flocculant', 'Carbon Filter']
      return materials.map(material => ({
        material,
        consumed: `${(100 + Math.random() * 400).toFixed(0)} kg`,
        unit_cost: `$${(2 + Math.random() * 8).toFixed(2)}/kg`,
        total_cost: `$${(500 + Math.random() * 2000).toFixed(2)}`,
        supplier: ['ChemCorp', 'AquaSupply', 'WaterTech'][Math.floor(Math.random() * 3)],
        delivery_date: new Date(Date.now() - Math.random() * 2592000000).toLocaleDateString(),
        batch_number: batches[Math.floor(Math.random() * batches.length)]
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
  const [filters, setFilters] = useState({
    dateRange: {
      start: new Date().toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0]
    },
    product: '',
    batch: '',
    shift: ''
  })

  const handlePrint = () => {
    window.print()
  }

  const handleExportCSV = () => {
    const data = generateMockData(activeTab)
    const columns = getColumns(activeTab)
    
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
    const titles = {
      daily: 'Daily Production Report',
      weekly: 'Weekly Performance Summary',
      monthly: 'Monthly Operations Overview',
      detailed: 'Detailed Batch Analysis',
      material: 'Material Consumption Report'
    }
    return titles[type as keyof typeof titles] || 'Report'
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
        {/* Header with Dark Mode Toggle */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Production Reports
            </h1>
            <p className="text-slate-400 mt-2">Comprehensive facility monitoring and analysis</p>
          </div>
          <DarkModeToggle />
        </div>

        {/* Report Navigation Tabs */}
        <ReportTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Filters Section */}
        <ReportFilters filters={filters} onFilterChange={setFilters} />

        {/* Export Buttons */}
        <ExportButtons onPrint={handlePrint} onExportCSV={handleExportCSV} />

        {/* Report Table */}
        <ReportTable
          data={generateMockData(activeTab)}
          columns={getColumns(activeTab)}
          title={getReportTitle(activeTab)}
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