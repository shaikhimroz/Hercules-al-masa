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
  orderId: string
  batchId: string
  productName: string
  binNumber: string
  binName: string
  matCode: string
  matName: string
  qtySpSetpoint: number
  qtyOut: number
  dosed: boolean
  timestamp: string
  lineNumber: string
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

  const products = [
    'Water Treatment Formula A',
    'Coagulation Mix Type B',
    'Disinfection Blend C',
    'pH Balance Solution D',
    'Clarification Mix E'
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
  
  // Generate batches with multiple materials each
  const batches: PLCReportData[] = []
  const numBatches = Math.floor(count / 4) // Each batch will have 3-5 materials
  
  for (let batchIndex = 0; batchIndex < numBatches; batchIndex++) {
    const product = products[Math.floor(Math.random() * products.length)]
    const line = lines[Math.floor(Math.random() * lines.length)]
    
    const baseDate = new Date()
    const daysAgo = Math.floor(Math.random() * 30)
    const timestamp = new Date(baseDate.getTime() - daysAgo * 24 * 60 * 60 * 1000)
    
    const batchId = `BATCH-${String(batchIndex + 1).padStart(4, '0')}`
    const orderId = `ORD-${String(Math.floor(batchIndex / 3) + 1).padStart(4, '0')}`
    
    // Each batch has 3-5 different materials
    const materialsPerBatch = 3 + Math.floor(Math.random() * 3)
    // Use more realistic material combinations for batches
    const materialCombinations = [
      ['CHL001', 'COG002', 'FLC003', 'ALM004'], // Coagulation batch
      ['SOD006', 'POT007', 'LIM005'], // Disinfection batch  
      ['FER008', 'ACT009', 'POL010', 'LIM005'], // Filtration batch
      ['CHL001', 'ALM004', 'LIM005'], // pH adjustment batch
      ['COG002', 'FLC003', 'POL010'] // Flocculation batch
    ]
    
    const combIndex = batchIndex % materialCombinations.length
    const selectedMaterialCodes = materialCombinations[combIndex]
    const selectedMaterials = materials.filter(m => selectedMaterialCodes.includes(m.code))
    
    selectedMaterials.forEach((material, materialIndex) => {
      const bin = bins[Math.floor(Math.random() * bins.length)]
      const setpoint = 50 + Math.random() * 200 // Smaller quantities per material
      const actual = setpoint * (0.95 + Math.random() * 0.1) // ±5% variation
      const dosed = Math.random() > 0.15 // 85% chance of being dosed (true)
      
      if (dosed) { // Only include dosed items
        batches.push({
          orderId: orderId,
          batchId: batchId,
          productName: product,
          binNumber: bin.number,
          binName: bin.name,
          matCode: material.code,
          matName: material.name,
          qtySpSetpoint: parseFloat(setpoint.toFixed(2)),
          qtyOut: parseFloat(actual.toFixed(2)),
          dosed: dosed,
          timestamp: timestamp.toISOString(),
          lineNumber: line
        })
      }
    })
  }
  
  return batches.sort((a, b) => {
    // Sort by batch ID first, then by material code for consistent ordering
    if (a.batchId !== b.batchId) {
      return b.batchId.localeCompare(a.batchId)
    }
    return a.matCode.localeCompare(b.matCode)
  })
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

// Aggregate data for summary reports by product
const aggregateByProduct = (data: PLCReportData[], groupBy: 'day' | 'week' | 'month') => {
  const grouped = data.reduce((acc, item) => {
    const date = new Date(item.timestamp)
    let periodKey: string

    switch (groupBy) {
      case 'day':
        periodKey = date.toISOString().split('T')[0]
        break
      case 'week':
        const weekStart = new Date(date)
        weekStart.setDate(date.getDate() - date.getDay())
        periodKey = weekStart.toISOString().split('T')[0]
        break
      case 'month':
        periodKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
        break
      default:
        periodKey = date.toISOString().split('T')[0]
    }

    const key = `${periodKey}-${item.productName}`

    if (!acc[key]) {
      acc[key] = {
        period: periodKey,
        productName: item.productName,
        noOfBatches: 0,
        sumSP: 0,
        sumAct: 0,
        errKg: 0,
        errPercent: 0
      }
    }

    acc[key].noOfBatches++
    acc[key].sumSP += item.qtySpSetpoint
    acc[key].sumAct += item.qtyOut

    return acc
  }, {} as any)

  return Object.values(grouped).map((item: any) => ({
    ...item,
    errKg: parseFloat((item.sumAct - item.sumSP).toFixed(2)),
    errPercent: parseFloat((((item.sumAct - item.sumSP) / item.sumSP) * 100).toFixed(2))
  }))
}

// Aggregate data for material consumption report
const aggregateByMaterial = (data: PLCReportData[]) => {
  const grouped = data.reduce((acc, item) => {
    const key = item.matCode

    if (!acc[key]) {
      acc[key] = {
        materialName: item.matName,
        code: item.matCode,
        plannedKG: 0,
        actualKG: 0,
        differencePercent: 0
      }
    }

    acc[key].plannedKG += item.qtySpSetpoint
    acc[key].actualKG += item.qtyOut

    return acc
  }, {} as any)

  return Object.values(grouped).map((item: any) => ({
    ...item,
    plannedKG: parseFloat(item.plannedKG.toFixed(2)),
    actualKG: parseFloat(item.actualKG.toFixed(2)),
    differencePercent: parseFloat((((item.actualKG - item.plannedKG) / item.plannedKG) * 100).toFixed(2))
  }))
}

// Report table components
interface ReportTableProps {
  data: PLCReportData[]
  reportType: string
}

// Product Summary Report Table (Daily, Weekly, Monthly)
function ProductSummaryTable({ data }: { data: any[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700 light:border-gray-300">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-cyan-600 to-blue-600 light:from-blue-600 light:to-indigo-600 border-b-2 border-cyan-400 light:border-blue-400">
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Product Name</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">No Of Batches</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Sum SP</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Sum Act</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Err Kg</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Err %</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className={`border-b border-slate-700/30 light:border-gray-200 hover:bg-slate-600/20 light:hover:bg-blue-50 transition-colors ${
              index % 2 === 0 
                ? 'bg-slate-800/30 light:bg-gray-50' 
                : 'bg-slate-800/10 light:bg-white'
            }`}>
              <td className="py-3 px-4 text-white light:text-gray-900 text-sm font-medium">{row.productName}</td>
              <td className="py-3 px-4 text-cyan-400 light:text-blue-600 text-sm font-medium">{row.noOfBatches}</td>
              <td className="py-3 px-4 text-green-400 light:text-green-600 text-sm font-medium">{row.sumSP.toFixed(2)}</td>
              <td className="py-3 px-4 text-blue-400 light:text-blue-700 text-sm font-medium">{row.sumAct.toFixed(2)}</td>
              <td className="py-3 px-4 text-orange-400 light:text-orange-600 text-sm font-medium">{row.errKg}</td>
              <td className="py-3 px-4 text-purple-400 light:text-purple-600 text-sm font-medium">{row.errPercent}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Material Consumption Report Table
function MaterialConsumptionTable({ data }: { data: any[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700 light:border-gray-300">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-cyan-600 to-blue-600 light:from-blue-600 light:to-indigo-600 border-b-2 border-cyan-400 light:border-blue-400">
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Material Name</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Code</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Planned KG</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Actual KG</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Difference %</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index} className={`border-b border-slate-700/30 light:border-gray-200 hover:bg-slate-600/20 light:hover:bg-blue-50 transition-colors ${
              index % 2 === 0 
                ? 'bg-slate-800/30 light:bg-gray-50' 
                : 'bg-slate-800/10 light:bg-white'
            }`}>
              <td className="py-3 px-4 text-white light:text-gray-900 text-sm font-medium">{row.materialName}</td>
              <td className="py-3 px-4 text-orange-400 light:text-orange-600 font-mono text-sm font-medium">{row.code}</td>
              <td className="py-3 px-4 text-green-400 light:text-green-600 text-sm font-medium">{row.plannedKG.toFixed(2)}</td>
              <td className="py-3 px-4 text-blue-400 light:text-blue-700 text-sm font-medium">{row.actualKG.toFixed(2)}</td>
              <td className="py-3 px-4 text-purple-400 light:text-purple-600 text-sm font-medium">{row.differencePercent}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Detailed Report Table with batch grouping
function DetailedReportTable({ data }: ReportTableProps) {
  // Group data by batch ID
  const groupedData = useMemo(() => {
    const groups = data.reduce((acc, item) => {
      if (!acc[item.batchId]) {
        acc[item.batchId] = {
          batch: item,
          materials: []
        }
      }
      acc[item.batchId].materials.push(item)
      return acc
    }, {} as any)
    
    return Object.values(groups)
  }, [data])

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-700 light:border-gray-300">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-cyan-600 to-blue-600 light:from-blue-600 light:to-indigo-600 border-b-2 border-cyan-400 light:border-blue-400">
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide w-1/3">Batch</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Material Name</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Code</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Set Point</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Actual</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Err Kg</th>
            <th className="text-left py-3 px-4 text-white font-semibold text-sm uppercase tracking-wide">Err %</th>
          </tr>
        </thead>
        <tbody>
          {groupedData.map((group: any, groupIndex) => {
            const batch = group.batch
            const materials = group.materials
            
            return materials.map((material: PLCReportData, materialIndex: number) => {
              const errKg = material.qtyOut - material.qtySpSetpoint
              const errPercent = ((errKg / material.qtySpSetpoint) * 100).toFixed(2)
              const isFirstMaterial = materialIndex === 0
              
              return (
                <tr key={`${batch.batchId}-${materialIndex}`} className={`border-b border-slate-700/30 light:border-gray-200 hover:bg-slate-600/20 light:hover:bg-blue-50 transition-colors ${
                  (groupIndex * materials.length + materialIndex) % 2 === 0 
                    ? 'bg-slate-800/30 light:bg-gray-50' 
                    : 'bg-slate-800/10 light:bg-white'
                }`}>
                  {isFirstMaterial ? (
                    <td 
                      rowSpan={materials.length} 
                      className="py-3 px-4 bg-gradient-to-b from-slate-700/40 to-slate-800/60 light:from-blue-50 light:to-blue-100 border-r border-slate-600 light:border-gray-300 align-top"
                    >
                      <div className="space-y-1">
                        <div className="text-white light:text-gray-900 font-semibold text-sm">
                          {batch.batchId}
                        </div>
                        <div className="text-slate-400 light:text-gray-600 text-xs">
                          {batch.productName}
                        </div>
                        <div className="text-slate-500 light:text-gray-500 text-xs">
                          {new Date(batch.timestamp).toLocaleDateString()}
                        </div>
                        <div className="text-slate-500 light:text-gray-500 text-xs">
                          {batch.lineNumber}
                        </div>
                        <div className="text-slate-500 light:text-gray-500 text-xs">
                          {materials.reduce((sum, m) => sum + m.qtyOut, 0).toFixed(0)} kg
                        </div>
                      </div>
                    </td>
                  ) : null}
                  <td className="py-3 px-4 text-white light:text-gray-900 text-sm font-medium">{material.matName}</td>
                  <td className="py-3 px-4 text-orange-400 light:text-orange-600 font-mono text-sm font-medium">{material.matCode}</td>
                  <td className="py-3 px-4 text-green-400 light:text-green-600 text-sm font-medium">{material.qtySpSetpoint.toFixed(2)}</td>
                  <td className="py-3 px-4 text-blue-400 light:text-blue-700 text-sm font-medium">{material.qtyOut.toFixed(2)}</td>
                  <td className="py-3 px-4 text-orange-400 light:text-orange-600 text-sm font-medium">{errKg.toFixed(2)}</td>
                  <td className={`py-3 px-4 text-sm font-medium ${Math.abs(parseFloat(errPercent)) > 5 ? 'text-red-400 light:text-red-600' : 'text-green-400 light:text-green-600'}`}>
                    {errPercent}%
                  </td>
                </tr>
              )
            })
          })}
        </tbody>
      </table>
    </div>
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
  const rawData = useMemo(() => generatePLCReportData('all', 300), [])
  
  // Get unique values for filters
  const availableBins = useMemo(() => [...new Set(rawData.map(item => item.binNumber))], [rawData])
  const availableBatches = useMemo(() => [...new Set(rawData.map(item => item.batchId))], [rawData])
  const availableLines = useMemo(() => [...new Set(rawData.map(item => item.lineNumber))], [rawData])

  // Filter data based on current filters
  const filteredData = useMemo(() => filterReportData(rawData, filters, activeTab), [rawData, filters, activeTab])

  // Generate aggregated data for summary reports
  const dailyData = useMemo(() => aggregateByProduct(filteredData, 'day'), [filteredData])
  const weeklyData = useMemo(() => aggregateByProduct(filteredData, 'week'), [filteredData])
  const monthlyData = useMemo(() => aggregateByProduct(filteredData, 'month'), [filteredData])
  const materialData = useMemo(() => aggregateByMaterial(filteredData), [filteredData])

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
    <div className="space-y-4">
      {/* Filters with Export Actions */}
      <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200 light:shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-white light:text-gray-900 flex items-center gap-2 text-lg">
              <Filter className="h-4 w-4 text-cyan-400 light:text-blue-600" />
              Report Filters
            </CardTitle>
            <div className="flex gap-2">
              <Button onClick={exportData} variant="outline" size="sm" className="border-green-600 light:border-green-600 text-green-400 light:text-green-700 hover:bg-green-900/30 light:hover:bg-green-50 light:hover:text-green-800 bg-transparent light:bg-white">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              <Button onClick={() => window.print()} variant="outline" size="sm" className="border-blue-600 light:border-blue-600 text-blue-400 light:text-blue-700 hover:bg-blue-900/30 light:hover:bg-blue-50 light:hover:text-blue-800 bg-transparent light:bg-white">
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3">
            <div>
              <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Start Date</label>
              <Input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm"
              />
            </div>
            
            <div>
              <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">End Date</label>
              <Input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm"
              />
            </div>
            
            <div>
              <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Production Lines</label>
              <Select onValueChange={(value) => setFilters({ ...filters, selectedLines: value === 'all' ? [] : [value] })}>
                <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                  <SelectValue placeholder="All Lines" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                  <SelectItem value="all">All Lines</SelectItem>
                  {availableLines.map(line => (
                    <SelectItem key={line} value={line}>{line}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Bins</label>
              <Select onValueChange={(value) => setFilters({ ...filters, selectedBins: value === 'all' ? [] : [value] })}>
                <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                  <SelectValue placeholder="All Bins" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                  <SelectItem value="all">All Bins</SelectItem>
                  {availableBins.slice(0, 10).map(bin => (
                    <SelectItem key={bin} value={bin}>{bin}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-slate-300 light:text-gray-700 text-xs mb-1 block">Batches</label>
              <Select onValueChange={(value) => setFilters({ ...filters, selectedBatches: value === 'all' ? [] : [value] })}>
                <SelectTrigger className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-700 h-8 text-sm">
                  <SelectValue placeholder="All Batches" />
                </SelectTrigger>
                <SelectContent className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300">
                  <SelectItem value="all">All Batches</SelectItem>
                  {availableBatches.slice(0, 15).map(batch => (
                    <SelectItem key={batch} value={batch}>{batch}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-end gap-2">
              <Button
                onClick={() => setFilters({
                  startDate: '',
                  endDate: '',
                  selectedBins: [],
                  selectedBatches: [],
                  selectedLines: []
                })}
                variant="outline"
                size="sm"
                className="border-slate-600 light:border-gray-500 text-slate-300 light:text-gray-700 hover:bg-slate-700 light:hover:bg-gray-100 light:hover:text-gray-800 bg-transparent light:bg-white h-8"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-slate-800/50 light:bg-gray-100 border border-slate-700 light:border-gray-200">
          <TabsTrigger value="daily" className="data-[state=active]:bg-cyan-600 light:data-[state=active]:bg-blue-600 data-[state=active]:text-white light:data-[state=active]:text-white">
            <Activity className="h-4 w-4 mr-2" />
            Daily Report
          </TabsTrigger>
          <TabsTrigger value="weekly" className="data-[state=active]:bg-cyan-600 light:data-[state=active]:bg-blue-600 data-[state=active]:text-white light:data-[state=active]:text-white">
            <BarChart3 className="h-4 w-4 mr-2" />
            Weekly Report
          </TabsTrigger>
          <TabsTrigger value="monthly" className="data-[state=active]:bg-cyan-600 light:data-[state=active]:bg-blue-600 data-[state=active]:text-white light:data-[state=active]:text-white">
            <Calendar className="h-4 w-4 mr-2" />
            Monthly Report
          </TabsTrigger>
          <TabsTrigger value="detailed" className="data-[state=active]:bg-cyan-600 light:data-[state=active]:bg-blue-600 data-[state=active]:text-white light:data-[state=active]:text-white">
            <Layers className="h-4 w-4 mr-2" />
            Detailed Report
          </TabsTrigger>
          <TabsTrigger value="material" className="data-[state=active]:bg-cyan-600 light:data-[state=active]:bg-blue-600 data-[state=active]:text-white light:data-[state=active]:text-white">
            <Package className="h-4 w-4 mr-2" />
            Material Consumption
          </TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="mt-3">
          <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-white light:text-gray-900 text-lg">Daily Production Summary</CardTitle>
              <CardDescription className="text-slate-300 light:text-gray-600 text-sm">
                Daily aggregated production data from Mix Line 1 & 2 ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ProductSummaryTable data={dailyData} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weekly" className="mt-3">
          <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-white light:text-gray-900 text-lg">Weekly Production Summary</CardTitle>
              <CardDescription className="text-slate-300 light:text-gray-600 text-sm">
                Weekly aggregated production data from Mix Line 1 & 2 ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ProductSummaryTable data={weeklyData} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monthly" className="mt-3">
          <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-white light:text-gray-900 text-lg">Monthly Production Summary</CardTitle>
              <CardDescription className="text-slate-300 light:text-gray-600 text-sm">
                Monthly aggregated production data from Mix Line 1 & 2 ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ProductSummaryTable data={monthlyData} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="detailed" className="mt-3">
          <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-white light:text-gray-900 text-lg">Detailed Batch Report</CardTitle>
              <CardDescription className="text-slate-300 light:text-gray-600 text-sm">
                Complete batch-level data with all Mix Line information ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <DetailedReportTable data={filteredData} reportType="detailed" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="material" className="mt-3">
          <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-white light:text-gray-900 text-lg">Material Consumption Analysis</CardTitle>
              <CardDescription className="text-slate-300 light:text-gray-600 text-sm">
                Material usage efficiency and consumption patterns ({filteredData.length} records)
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <MaterialConsumptionTable data={materialData} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export function PLCReports() {
  return (
    <WaterSystemLayout 
      title="PLC Production Reports" 
      subtitle="Comprehensive production line reporting with Mix Line 1 & 2 integration"
    >
      <PLCReportsContent />
    </WaterSystemLayout>
  )
}