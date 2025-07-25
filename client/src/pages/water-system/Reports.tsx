import { useState } from 'react'
import { Calendar, Download, FileText, Filter, Printer, Search, Sun, Moon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { WaterSystemLayout } from '@/components/water-system/WaterSystemLayout'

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

// Report Tabs Component
function ReportTabs({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  const tabs = [
    { id: 'daily', label: 'Daily Report', icon: Calendar },
    { id: 'weekly', label: 'Weekly Report', icon: Calendar },
    { id: 'monthly', label: 'Monthly Report', icon: Calendar },
    { id: 'detailed', label: 'Detailed Report', icon: FileText },
    { id: 'material', label: 'Material Consumption', icon: Filter }
  ]

  return (
    <div className="flex space-x-1 bg-slate-950/50 p-1 rounded-lg border border-slate-700/30">
      {tabs.map((tab) => {
        const Icon = tab.icon
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-md transition-all duration-300
              ${activeTab === tab.id
                ? 'bg-cyan-600/20 text-cyan-400 border border-cyan-500/40 shadow-lg shadow-cyan-500/20'
                : 'text-slate-400 hover:text-cyan-300 hover:bg-slate-800/50'
              }
            `}
          >
            <Icon className="h-4 w-4" />
            <span className="text-sm font-medium">{tab.label}</span>
          </button>
        )
      })}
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

// Generic Report Table Component
function ReportTable({ headers, data }: { headers: string[]; data: any[] }) {
  return (
    <div className="bg-slate-950/50 rounded-lg border border-slate-700/30 overflow-hidden">
      <div className="overflow-x-auto max-h-96">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-800/50 border-b border-slate-700">
              {headers.map((header, index) => (
                <th key={index} className="px-6 py-3 text-left text-xs font-medium text-cyan-400 uppercase tracking-wider">
                  {header}
                </th>
              ))}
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

export function Reports() {
  const [activeTab, setActiveTab] = useState('daily')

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

  const getReportData = () => {
    switch (activeTab) {
      case 'daily':
        return {
          headers: ['Time', 'Production', 'Quality', 'Energy', 'Alerts'],
          data: dailyReportData
        }
      case 'weekly':
        return {
          headers: ['Week', 'Total Production', 'Avg Quality', 'Total Energy', 'Downtime'],
          data: weeklyReportData
        }
      case 'monthly':
        return {
          headers: ['Month', 'Production', 'Quality', 'Energy', 'Efficiency'],
          data: monthlyReportData
        }
      case 'detailed':
        return {
          headers: ['Facility', 'Batch', 'Product', 'Start Time', 'End Time', 'Yield', 'Notes'],
          data: detailedReportData
        }
      case 'material':
        return {
          headers: ['Material', 'Consumed', 'Unit', 'Cost', 'Supplier'],
          data: materialConsumptionData
        }
      default:
        return { headers: [], data: [] }
    }
  }

  const { headers, data } = getReportData()

  return (
    <WaterSystemLayout 
      title="Fakieh Reports Management" 
      subtitle="Comprehensive reporting and analytics dashboard"
    >
      <div className="space-y-6">
        {/* Header with Dark Mode Toggle */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Production Reports</h2>
            <p className="text-slate-400">Generate and export detailed production analytics</p>
          </div>
          <DarkModeToggle />
        </div>

        {/* Report Tabs */}
        <ReportTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Filters */}
        <ReportFilters />

        {/* Export Buttons */}
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <Search className="h-4 w-4" />
            <span>Showing {data.length} records</span>
          </div>
          <ExportButtons onPrint={handlePrint} onExport={handleExport} />
        </div>

        {/* Report Table */}
        <ReportTable headers={headers} data={data} />

        {/* Summary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-950/50 p-4 rounded-lg border border-slate-700/30 hover:border-cyan-500/40 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Records</p>
                <p className="text-2xl font-bold text-cyan-400">{data.length}</p>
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
                <p className="text-sm text-slate-400">Last Updated</p>
                <p className="text-lg font-semibold text-orange-400">Just Now</p>
              </div>
              <Download className="h-8 w-8 text-orange-400/60" />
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