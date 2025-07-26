import { useState, useMemo } from 'react'
import { WaterSystemLayout } from '@/components/water-system/WaterSystemLayout'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Calendar, Filter, Download, Printer, Database, Activity, BarChart3, Layers, Package } from 'lucide-react'

// Types for PLC reporting data
interface PLCReportData {
  batchId: string
  binNumber: string
  binName: string
  matCode: string
  matName: string
  qtySpSetpoint: number
  qtyOut: number
  dosed: number
  timestamp: string
  lineNumber: string
  status: 'completed' | 'in-progress' | 'failed'
}

interface ReportFilters {
  startDate: string
  endDate: string
  selectedBins: string[]
  selectedBatches: string[]
  selectedLines: string[]
}

// Mock data generator for PLC reports
const generatePLCReportData = (reportType: string, count: number = 50): PLCReportData[] => {
  const materials = [
    { code: 'CHL001', name: 'Chlorine Solution' },
    { code: 'COG002', name: 'Coagulant PAC' },
    { code: 'FLC003', name: 'Flocculant Polymer' },
    { code: 'ALM004', name: 'Aluminum Sulfate' },
    { code: 'LIM005', name: 'Lime Slurry' },
    { code: 'SOD006', name: 'Sodium Hypochlorite' },
    { code: 'POT007', name: 'Potassium Permanganate' },
    { code: 'FER008', name: 'Ferric Chloride' },
    { code: 'ACT009', name: 'Activated Carbon' },
    { code: 'POL010', name: 'Polymer Solution' }
  ]

  const bins = [
    { number: 'BIN001', name: 'Primary Chemical Storage' },
    { number: 'BIN002', name: 'Secondary Treatment Tank' },
    { number: 'BIN003', name: 'Coagulation Chamber' },
    { number: 'BIN004', name: 'Flocculation Basin' },
    { number: 'BIN005', name: 'Settling Tank' },
    { number: 'BIN006', name: 'Filtration Unit' },
    { number: 'BIN007', name: 'Disinfection Chamber' },
    { number: 'BIN008', name: 'pH Adjustment Tank' },
    { number: 'BIN009', name: 'Storage Reservoir' },
    { number: 'BIN010', name: 'Distribution Tank' }
  ]

  const lines = ['Line1', 'Line2', 'MixLine1', 'MixLine2']
  
  return Array.from({ length: count }, (_, i) => {
    const material = materials[Math.floor(Math.random() * materials.length)]
    const bin = bins[Math.floor(Math.random() * bins.length)]
    const line = lines[Math.floor(Math.random() * lines.length)]
    
    const baseDate = new Date()
    const daysAgo = Math.floor(Math.random() * 30)
    const timestamp = new Date(baseDate.getTime() - daysAgo * 24 * 60 * 60 * 1000)
    
    const setpoint = 100 + Math.random() * 900
    const actual = setpoint * (0.95 + Math.random() * 0.1) // ±5% variation
    const dosed = actual * (0.98 + Math.random() * 0.04) // ±2% variation
    
    return {
      batchId: `BATCH-${String(i + 1).padStart(4, '0')}`,
      binNumber: bin.number,
      binName: bin.name,
      matCode: material.code,
      matName: material.name,
      qtySpSetpoint: parseFloat(setpoint.toFixed(2)),
      qtyOut: parseFloat(actual.toFixed(2)),
      dosed: parseFloat(dosed.toFixed(2)),
      timestamp: timestamp.toISOString(),
      lineNumber: line,
      status: Math.random() > 0.1 ? 'completed' : Math.random() > 0.5 ? 'in-progress' : 'failed'
    }
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

// Report filtering logic
const filterReportData = (data: PLCReportData[], filters: ReportFilters, reportType: string): PLCReportData[] => {
  let filtered = data

  // Date filtering
  if (filters.startDate) {
    filtered = filtered.filter(item => item.timestamp >= filters.startDate)
  }
  if (filters.endDate) {
    filtered = filtered.filter(item => item.timestamp <= filters.endDate)
  }

  // Bin filtering
  if (filters.selectedBins.length > 0) {
    filtered = filtered.filter(item => filters.selectedBins.includes(item.binNumber))
  }

  // Batch filtering
  if (filters.selectedBatches.length > 0) {
    filtered = filtered.filter(item => filters.selectedBatches.includes(item.batchId))
  }

  // Line filtering
  if (filters.selectedLines.length > 0) {
    filtered = filtered.filter(item => filters.selectedLines.includes(item.lineNumber))
  }

  return filtered
}

// Aggregate data for summary reports
const aggregateReportData = (data: PLCReportData[], groupBy: 'day' | 'week' | 'month') => {
  const grouped = data.reduce((acc, item) => {
    const date = new Date(item.timestamp)
    let key: string

    switch (groupBy) {
      case 'day':
        key = date.toISOString().split('T')[0]
        break
      case 'week':
        const weekStart = new Date(date)
        weekStart.setDate(date.getDate() - date.getDay())
        key = weekStart.toISOString().split('T')[0]
        break
      case 'month':
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        break
      default:
        key = date.toISOString().split('T')[0]
    }

    if (!acc[key]) {
      acc[key] = {
        period: key,
        totalBatches: 0,
        totalSetpoint: 0,
        totalActual: 0,
        totalDosed: 0,
        completedBatches: 0,
        failedBatches: 0,
        materials: new Set<string>(),
        bins: new Set<string>()
      }
    }

    acc[key].totalBatches++
    acc[key].totalSetpoint += item.qtySpSetpoint
    acc[key].totalActual += item.qtyOut
    acc[key].totalDosed += item.dosed
    acc[key].materials.add(item.matName)
    acc[key].bins.add(item.binName)
    
    if (item.status === 'completed') acc[key].completedBatches++
    if (item.status === 'failed') acc[key].failedBatches++

    return acc
  }, {} as any)

  return Object.values(grouped).map((item: any) => ({
    ...item,
    materialCount: item.materials.size,
    binCount: item.bins.size,
    efficiency: ((item.completedBatches / item.totalBatches) * 100).toFixed(1),
    variance: (((item.totalActual - item.totalSetpoint) / item.totalSetpoint) * 100).toFixed(2)
  }))
}

// Report table components
interface ReportTableProps {
  data: PLCReportData[]
  reportType: string
}

function DetailedReportTable({ data }: ReportTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700">
            <th className="text-left p-3 text-slate-300 font-medium">Batch ID</th>
            <th className="text-left p-3 text-slate-300 font-medium">Bin Number</th>
            <th className="text-left p-3 text-slate-300 font-medium">Bin Name</th>
            <th className="text-left p-3 text-slate-300 font-medium">Mat Code</th>
            <th className="text-left p-3 text-slate-300 font-medium">Material Name</th>
            <th className="text-left p-3 text-slate-300 font-medium">Qty SP</th>
            <th className="text-left p-3 text-slate-300 font-medium">Qty Out</th>
            <th className="text-left p-3 text-slate-300 font-medium">Dosed</th>
            <th className="text-left p-3 text-slate-300 font-medium">Line</th>
            <th className="text-left p-3 text-slate-300 font-medium">Status</th>
            <th className="text-left p-3 text-slate-300 font-medium">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-700/30">
              <td className="p-3 text-white font-mono">{row.batchId}</td>
              <td className="p-3 text-cyan-400 font-mono">{row.binNumber}</td>
              <td className="p-3 text-slate-300">{row.binName}</td>
              <td className="p-3 text-orange-400 font-mono">{row.matCode}</td>
              <td className="p-3 text-slate-300">{row.matName}</td>
              <td className="p-3 text-green-400">{row.qtySpSetpoint.toFixed(2)}</td>
              <td className="p-3 text-blue-400">{row.qtyOut.toFixed(2)}</td>
              <td className="p-3 text-purple-400">{row.dosed.toFixed(2)}</td>
              <td className="p-3 text-slate-300">{row.lineNumber}</td>
              <td className="p-3">
                <Badge variant={row.status === 'completed' ? 'default' : row.status === 'failed' ? 'destructive' : 'secondary'}>
                  {row.status}
                </Badge>
              </td>
              <td className="p-3 text-slate-400 text-sm">
                {new Date(row.timestamp).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function SummaryReportTable({ data, groupBy }: { data: any[], groupBy: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700">
            <th className="text-left p-3 text-slate-300 font-medium">Period</th>
            <th className="text-left p-3 text-slate-300 font-medium">Total Batches</th>
            <th className="text-left p-3 text-slate-300 font-medium">Completed</th>
            <th className="text-left p-3 text-slate-300 font-medium">Failed</th>
            <th className="text-left p-3 text-slate-300 font-medium">Efficiency %</th>
            <th className="text-left p-3 text-slate-300 font-medium">Total SP</th>
            <th className="text-left p-3 text-slate-300 font-medium">Total Actual</th>
            <th className="text-left p-3 text-slate-300 font-medium">Variance %</th>
            <th className="text-left p-3 text-slate-300 font-medium">Materials</th>
            <th className="text-left p-3 text-slate-300 font-medium">Bins Used</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-700/30">
              <td className="p-3 text-white font-medium">{row.period}</td>
              <td className="p-3 text-cyan-400">{row.totalBatches}</td>
              <td className="p-3 text-green-400">{row.completedBatches}</td>
              <td className="p-3 text-red-400">{row.failedBatches}</td>
              <td className="p-3 text-blue-400">{row.efficiency}%</td>
              <td className="p-3 text-slate-300">{row.totalSetpoint.toFixed(2)}</td>
              <td className="p-3 text-slate-300">{row.totalActual.toFixed(2)}</td>
              <td className="p-3 text-orange-400">{row.variance}%</td>
              <td className="p-3 text-purple-400">{row.materialCount}</td>
              <td className="p-3 text-slate-400">{row.binCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function MaterialConsumptionTable({ data }: ReportTableProps) {
  const materialSummary = useMemo(() => {
    const summary = data.reduce((acc, item) => {
      if (!acc[item.matCode]) {
        acc[item.matCode] = {
          matCode: item.matCode,
          matName: item.matName,
          totalSetpoint: 0,
          totalActual: 0,
          totalDosed: 0,
          batchCount: 0
        }
      }
      
      acc[item.matCode].totalSetpoint += item.qtySpSetpoint
      acc[item.matCode].totalActual += item.qtyOut
      acc[item.matCode].totalDosed += item.dosed
      acc[item.matCode].batchCount++
      
      return acc
    }, {} as any)

    return Object.values(summary).map((item: any) => ({
      ...item,
      avgSetpoint: (item.totalSetpoint / item.batchCount).toFixed(2),
      avgActual: (item.totalActual / item.batchCount).toFixed(2),
      avgDosed: (item.totalDosed / item.batchCount).toFixed(2),
      efficiency: ((item.totalDosed / item.totalSetpoint) * 100).toFixed(1)
    }))
  }, [data])

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-slate-800/50 border-b border-slate-700">
            <th className="text-left p-3 text-slate-300 font-medium">Material Code</th>
            <th className="text-left p-3 text-slate-300 font-medium">Material Name</th>
            <th className="text-left p-3 text-slate-300 font-medium">Total Batches</th>
            <th className="text-left p-3 text-slate-300 font-medium">Total SP</th>
            <th className="text-left p-3 text-slate-300 font-medium">Total Actual</th>
            <th className="text-left p-3 text-slate-300 font-medium">Total Dosed</th>
            <th className="text-left p-3 text-slate-300 font-medium">Avg SP</th>
            <th className="text-left p-3 text-slate-300 font-medium">Avg Actual</th>
            <th className="text-left p-3 text-slate-300 font-medium">Efficiency %</th>
          </tr>
        </thead>
        <tbody>
          {materialSummary.map((row: any, index) => (
            <tr key={index} className="border-b border-slate-700/50 hover:bg-slate-700/30">
              <td className="p-3 text-orange-400 font-mono">{row.matCode}</td>
              <td className="p-3 text-slate-300">{row.matName}</td>
              <td className="p-3 text-cyan-400">{row.batchCount}</td>
              <td className="p-3 text-green-400">{row.totalSetpoint.toFixed(2)}</td>
              <td className="p-3 text-blue-400">{row.totalActual.toFixed(2)}</td>
              <td className="p-3 text-purple-400">{row.totalDosed.toFixed(2)}</td>
              <td className="p-3 text-slate-300">{row.avgSetpoint}</td>
              <td className="p-3 text-slate-300">{row.avgActual}</td>
              <td className="p-3 text-yellow-400">{row.efficiency}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Filters component
interface FiltersProps {
  filters: ReportFilters
  onFiltersChange: (filters: ReportFilters) => void
  availableBins: string[]
  availableBatches: string[]
  availableLines: string[]
}

function ReportFilters({ filters, onFiltersChange, availableBins, availableBatches, availableLines }: FiltersProps) {
  return (
    <Card className="bg-slate-800/30 border-slate-700 mb-6">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Filter className="h-5 w-5 text-cyan-400" />
          Report Filters
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div>
            <label className="text-slate-300 text-sm mb-2 block">Start Date</label>
            <Input
              type="date"
              value={filters.startDate}
              onChange={(e) => onFiltersChange({ ...filters, startDate: e.target.value })}
              className="bg-slate-700 border-slate-600 text-white"
            />
          </div>
          
          <div>
            <label className="text-slate-300 text-sm mb-2 block">End Date</label>
            <Input
              type="date"
              value={filters.endDate}
              onChange={(e) => onFiltersChange({ ...filters, endDate: e.target.value })}
              className="bg-slate-700 border-slate-600 text-white"
            />
          </div>
          
          <div>
            <label className="text-slate-300 text-sm mb-2 block">Production Lines</label>
            <Select onValueChange={(value) => onFiltersChange({ ...filters, selectedLines: value === 'all' ? [] : [value] })}>
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="All Lines" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all">All Lines</SelectItem>
                {availableLines.map(line => (
                  <SelectItem key={line} value={line}>{line}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="text-slate-300 text-sm mb-2 block">Bins</label>
            <Select onValueChange={(value) => onFiltersChange({ ...filters, selectedBins: value === 'all' ? [] : [value] })}>
              <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                <SelectValue placeholder="All Bins" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all">All Bins</SelectItem>
                {availableBins.slice(0, 10).map(bin => (
                  <SelectItem key={bin} value={bin}>{bin}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-end gap-2">
            <Button
              onClick={() => onFiltersChange({
                startDate: '',
                endDate: '',
                selectedBins: [],
                selectedBatches: [],
                selectedLines: []
              })}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Main PLC Reports component
function PLCReportsContent() {
  const [activeTab, setActiveTab] = useState('daily')
  const [filters, setFilters] = useState<ReportFilters>({
    startDate: '',
    endDate: '',
    selectedBins: [],
    selectedBatches: [],
    selectedLines: []
  })

  // Generate mock data
  const rawData = useMemo(() => generatePLCReportData('all', 200), [])
  
  // Get unique values for filters
  const availableBins = useMemo(() => [...new Set(rawData.map(item => item.binNumber))], [rawData])
  const availableBatches = useMemo(() => [...new Set(rawData.map(item => item.batchId))], [rawData])
  const availableLines = useMemo(() => [...new Set(rawData.map(item => item.lineNumber))], [rawData])

  // Filter data based on current filters
  const filteredData = useMemo(() => filterReportData(rawData, filters, activeTab), [rawData, filters, activeTab])

  // Generate aggregated data for summary reports
  const dailyData = useMemo(() => aggregateReportData(filteredData, 'day'), [filteredData])
  const weeklyData = useMemo(() => aggregateReportData(filteredData, 'week'), [filteredData])
  const monthlyData = useMemo(() => aggregateReportData(filteredData, 'month'), [filteredData])

  const exportData = () => {
    const csvContent = filteredData.map(row => 
      `${row.batchId},${row.binNumber},${row.binName},${row.matCode},${row.matName},${row.qtySpSetpoint},${row.qtyOut},${row.dosed},${row.lineNumber},${row.status},${row.timestamp}`
    ).join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `plc-report-${activeTab}-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <Database className="h-8 w-8 text-cyan-400" />
            PLC Production Reports
          </h1>
          <p className="text-slate-300">
            Comprehensive production line reporting with Mix Line 1 & 2 integration
          </p>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={exportData} variant="outline" className="border-green-600 text-green-400 hover:bg-green-900/30">
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </Button>
          <Button onClick={() => window.print()} variant="outline" className="border-blue-600 text-blue-400 hover:bg-blue-900/30">
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Filters */}
      <ReportFilters
        filters={filters}
        onFiltersChange={setFilters}
        availableBins={availableBins}
        availableBatches={availableBatches}
        availableLines={availableLines}
      />

      {/* Reports Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-slate-800/50 border border-slate-700">
          <TabsTrigger value="daily" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            <Activity className="h-4 w-4 mr-2" />
            Daily Report
          </TabsTrigger>
          <TabsTrigger value="weekly" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            <BarChart3 className="h-4 w-4 mr-2" />
            Weekly Report
          </TabsTrigger>
          <TabsTrigger value="monthly" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            <Calendar className="h-4 w-4 mr-2" />
            Monthly Report
          </TabsTrigger>
          <TabsTrigger value="detailed" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            <Layers className="h-4 w-4 mr-2" />
            Detailed Report
          </TabsTrigger>
          <TabsTrigger value="material" className="data-[state=active]:bg-cyan-600 data-[state=active]:text-white">
            <Package className="h-4 w-4 mr-2" />
            Material Consumption
          </TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="mt-6">
          <Card className="bg-slate-800/30 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Daily Production Summary</CardTitle>
              <CardDescription className="text-slate-300">
                Daily aggregated production data from Mix Line 1 & 2 ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SummaryReportTable data={dailyData} groupBy="day" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weekly" className="mt-6">
          <Card className="bg-slate-800/30 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Weekly Production Summary</CardTitle>
              <CardDescription className="text-slate-300">
                Weekly aggregated production data from Mix Line 1 & 2 ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SummaryReportTable data={weeklyData} groupBy="week" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="mt-6">
          <Card className="bg-slate-800/30 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Monthly Production Summary</CardTitle>
              <CardDescription className="text-slate-300">
                Monthly aggregated production data from Mix Line 1 & 2 ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SummaryReportTable data={monthlyData} groupBy="month" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="detailed" className="mt-6">
          <Card className="bg-slate-800/30 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Detailed Batch Report</CardTitle>
              <CardDescription className="text-slate-300">
                Complete batch-level data with all Mix Line information ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DetailedReportTable data={filteredData} reportType="detailed" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="material" className="mt-6">
          <Card className="bg-slate-800/30 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Material Consumption Analysis</CardTitle>
              <CardDescription className="text-slate-300">
                Material usage efficiency and consumption patterns ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <MaterialConsumptionTable data={filteredData} reportType="material" />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export function PLCReports() {
  return (
    <WaterSystemLayout>
      <PLCReportsContent />
    </WaterSystemLayout>
  )
}