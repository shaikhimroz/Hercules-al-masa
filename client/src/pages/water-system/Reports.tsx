import { useState, useEffect } from 'react'
import { WaterSystemLayout } from '@/components/water-system/WaterSystemLayout'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Calendar, FileText, Filter, Settings, Search, Download, Printer } from 'lucide-react'

// NFM-style Report Structure
interface ProductBatch {
  batchName: string
  productName: string
  noOfBatches?: number
  sumSP?: number
  sumAct?: number
  err?: number
  errPercent?: number
  startTime?: string
  endTime?: string
  duration?: string
}

// Sample NFM-style data matching your images
const productBatchData: ProductBatch[] = [
  { batchName: 'FMAK 600-605PMA R1', productName: 'FMAK 100/331 Rumina', noOfBatches: 2, sumSP: 6100.00, sumAct: 7841.73, err: 1841.73, errPercent: 24.86 },
  { batchName: 'FMAK 600-605PMA R1', productName: 'FMAK 100/331 Rumina', noOfBatches: 3, sumSP: 15333.33, sumAct: 15335.66, err: 2.33, errPercent: 0.02 },
  { batchName: 'FMAK 600-605PMA C1', productName: 'FMAK 100/331 Rumina', noOfBatches: 9, sumSP: 96583.50, sumAct: 96212.51, err: -370.99, errPercent: -0.37 },
  { batchName: 'FM LOT - 143SP94 R1', productName: 'FM Ruminant 13%', noOfBatches: 32, sumSP: 96582.50, sumAct: 96212.51, err: 261.31, errPercent: 0.27 },
  { batchName: 'FM Meat Makina CR New', productName: 'FM Ruminant 13%', noOfBatches: 135, sumSP: 640065.58, sumAct: 640664.98, err: 458.20, errPercent: 0.11 },
  { batchName: 'FM Crushed Corn', productName: 'FM Ruminant 13%', noOfBatches: 27, sumSP: 160600.00, sumAct: 160565.23, err: 60.23, errPercent: 0.38 },
  { batchName: 'mustaz miv-grain', productName: 'FM Ruminant 13%', noOfBatches: 102, sumSP: 297500.50, sumAct: 296583.36, err: -1783.26, errPercent: 0.60 },
  { batchName: 'FM Corn Pro M Maker 1', productName: 'FM Ruminant 13%', noOfBatches: 71, sumSP: 213426.57, sumAct: 217724.44, err: 2294.45, errPercent: 1.98 }
]

const weeklyData: ProductBatch[] = [
  { productName: 'FM Ruminant 13%', noOfBatches: 315, sumSP: 544819.20, sumAct: 541819.35, err: -2998.85, errPercent: -0.28 },
  { productName: 'FM Meat Makina CR New', noOfBatches: 135, sumSP: 640065.58, sumAct: 640664.98, err: 458.20, errPercent: 0.11 },
  { productName: 'FM Crushed Corn', noOfBatches: 27, sumSP: 160600.00, sumAct: 160565.23, err: 60.23, errPercent: 0.38 },
  { productName: 'mustaz miv-grain', noOfBatches: 102, sumSP: 297500.50, sumAct: 296583.36, err: -1783.26, errPercent: 0.60 },
  { productName: 'FM Corn Pro M Maker 1', noOfBatches: 71, sumSP: 213426.57, sumAct: 217724.44, err: 2294.45, errPercent: 1.98 },
  { productName: 'FM Bakad Meat Maker -1', noOfBatches: 7, sumSP: 21409.00, sumAct: 21426.57, err: 118.57, errPercent: 0.54 },
  { productName: 'FM Bakad Pigeon Feed Pellet', noOfBatches: 4, sumSP: 12340.00, sumAct: 12453.46, err: 212.46, errPercent: 1.74 },
  { productName: 'Fm AL Vitamin Egg Maker 17%', noOfBatches: 5, sumSP: 15575.34, sumAct: 15469.82, err: 132.68, errPercent: 0.87 },
  { productName: 'FM AL Vitamin Mel-5 PL', noOfBatches: 14, sumSP: 42846.00, sumAct: 43115.56, err: 275.56, errPercent: 0.64 },
  { productName: 'FM AL Vitamin M Maker 1', noOfBatches: 9, sumSP: 25500.00, sumAct: 25590.00, err: 90.00, errPercent: 0.35 }
]

const dailyData: ProductBatch[] = [
  { productName: 'FM Bakad Egg Maker', noOfBatches: 2, sumSP: 6120.00, sumAct: 7841.73, err: 1841.73, errPercent: 24.86 },
  { productName: 'FM Crushed Corn', noOfBatches: 9, sumSP: 15333.33, sumAct: 15335.66, err: 2.85, errPercent: 0.02 },
  { productName: 'FM Ruminant 13%', noOfBatches: 32, sumSP: 96583.50, sumAct: 96212.51, err: 261.31, errPercent: 0.27 },
  { productName: 'FM Meat Makina CR New', noOfBatches: 9, sumSP: 23413.65, sumAct: 23403.36, err: 18.68, errPercent: 0.08 },
  { productName: 'Fm AL Vitamin Egg Maker 17%', noOfBatches: 3, sumSP: 9195.00, sumAct: 9178.50, err: 33.50, errPercent: 0.36 },
  { productName: 'FM Corn Pro M Maker 1', noOfBatches: 3, sumSP: 9000.00, sumAct: 8689.16, err: 36.17, errPercent: 1.40 },
  { productName: 'mustaz miv-grain', noOfBatches: 6, sumSP: 17460.00, sumAct: 18905.68, err: 549.68, errPercent: 3.15 },
  { productName: 'Bran Floccing', noOfBatches: 1, sumSP: 10.00, sumAct: 10.00, err: 0.00, errPercent: 0.00 },
  { productName: 'FMAK 100/431 Bakad M&H', noOfBatches: 2, sumSP: 936.94, sumAct: 938.96, err: 2.02, errPercent: 0.22 },
  { productName: 'FMAK 100/550 Broiler Sp HP', noOfBatches: 2, sumSP: 935.96, sumAct: 1038.34, err: 66.36, errPercent: 9.19 }
]

export function Reports() {
  const [activeTab, setActiveTab] = useState('product-batch-summary')
  const [selectedProduct, setSelectedProduct] = useState('')
  const [selectedBatch, setSelectedBatch] = useState('')
  const [selectedMaterial, setSelectedMaterial] = useState('')
  const [startDate, setStartDate] = useState('06/01/2025 07:00')
  const [endDate, setEndDate] = useState('06/30/2025 07:00')

  // NFM-style tabs based on your images
  const tabs = [
    { id: 'product-batch-summary', label: 'Product Batch Summary', active: true },
    { id: 'nfm-weekly', label: 'NFM Weekly', active: false },
    { id: 'nfm-monthly', label: 'NFM Monthly', active: false },
    { id: 'daily-report', label: 'Daily Report', active: false },
    { id: 'detailed-report', label: 'Detailed Report', active: false },
    { id: 'material-consumption', label: 'Material Consumption Report', active: false },
    { id: 'total-material-consumption', label: 'Total Material Consumption', active: false }
  ]

  const getCurrentData = () => {
    switch (activeTab) {
      case 'product-batch-summary': return productBatchData
      case 'nfm-weekly': return weeklyData
      case 'daily-report': return dailyData
      default: return productBatchData
    }
  }

  const getColumns = () => {
    switch (activeTab) {
      case 'product-batch-summary':
        return ['Batch Name', 'Product Name']
      case 'nfm-weekly':
        return ['Product Name', 'No Of Batches', 'Sum SP', 'Sum Act', 'Err Kg', 'Err %']
      case 'daily-report':
        return ['Product Name', 'No Of Batches', 'Sum SP', 'Sum Act', 'Err Kg', 'Err %']
      default:
        return ['Product Name', 'No Of Batches', 'Sum SP', 'Sum Act', 'Err Kg', 'Err %']
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      getColumns().join(',') + '\n' +
      getCurrentData().map(row => 
        getColumns().map(col => {
          switch (col) {
            case 'Batch Name': return row.batchName || ''
            case 'Product Name': return row.productName || ''
            case 'No Of Batches': return row.noOfBatches || ''
            case 'Sum SP': return row.sumSP || ''
            case 'Sum Act': return row.sumAct || ''
            case 'Err Kg': return row.err || ''
            case 'Err %': return row.errPercent ? `${row.errPercent}%` : ''
            default: return ''
          }
        }).join(',')
      ).join('\n')
    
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
      title="Fakieh Table Reports" 
      subtitle="Production batch and material consumption reports"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">Table Reports</h2>
          <div className="flex items-center space-x-3">
            <Select defaultValue="rust-red">
              <SelectTrigger className="w-32 bg-slate-800 border-slate-600">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rust-red">Rust Red</SelectItem>
                <SelectItem value="blue">Blue</SelectItem>
                <SelectItem value="green">Green</SelectItem>
              </SelectContent>
            </Select>

          </div>
        </div>

        {/* Filter Controls - NFM Style */}
        <div className="bg-slate-950/50 p-6 rounded-lg border border-slate-700/30">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Select Start Date:</label>
              <Input 
                type="text" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-slate-800 border-slate-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Select End Date:</label>
              <Input 
                type="text" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-slate-800 border-slate-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Select Product:</label>
              <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                <SelectTrigger className="bg-slate-800 border-slate-600">
                  <SelectValue placeholder="Select Product" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fm-ruminant">FM Ruminant 13%</SelectItem>
                  <SelectItem value="fm-meat-makina">FM Meat Makina CR New</SelectItem>
                  <SelectItem value="fm-crushed-corn">FM Crushed Corn</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Select Batch:</label>
              <Select value={selectedBatch} onValueChange={setSelectedBatch}>
                <SelectTrigger className="bg-slate-800 border-slate-600">
                  <SelectValue placeholder="Select Batch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="batch-1">FMAK 600-605PMA R1</SelectItem>
                  <SelectItem value="batch-2">FM LOT - 143SP94 R1</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Select Material:</label>
              <Select value={selectedMaterial} onValueChange={setSelectedMaterial}>
                <SelectTrigger className="bg-slate-800 border-slate-600">
                  <SelectValue placeholder="Select Material" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cobalt">Cobalt Pentamate 1</SelectItem>
                  <SelectItem value="bechius">Bechius Blend</SelectItem>
                  <SelectItem value="avalid">Avalid CV1000 Ztrpr</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-center">
            <Button 
              className="bg-red-800 hover:bg-red-700 text-white px-8 py-2 rounded"
            >
              VIEW
            </Button>
          </div>
        </div>

        {/* Report Tabs - NFM Style */}
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-red-800 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Date Range Display */}
        {activeTab === 'nfm-weekly' && (
          <div className="text-center">
            <label className="block text-sm font-medium text-slate-300 mb-2">Select Week Start Date:</label>
            <Input 
              type="text" 
              value="06/30/2025 07:00"
              className="bg-slate-800 border-slate-600 max-w-xs mx-auto mb-4"
            />
            <Button className="bg-red-800 hover:bg-red-700 text-white px-8 py-2 rounded">
              VIEW
            </Button>
          </div>
        )}

        {activeTab === 'daily-report' && (
          <div className="text-center">
            <label className="block text-sm font-medium text-slate-300 mb-2">Select Daily Start Date and Time:</label>
            <Input 
              type="text" 
              value="07/18/2025 07:00"
              className="bg-slate-800 border-slate-600 max-w-xs mx-auto mb-4"
            />
            <Button className="bg-red-800 hover:bg-red-700 text-white px-8 py-2 rounded">
              VIEW
            </Button>
          </div>
        )}

        {/* Report Title and Period */}
        <div className="text-center">
          <h3 className="text-xl font-bold text-white mb-2">
            {activeTab === 'product-batch-summary' && 'Product Batch Summary'}
            {activeTab === 'nfm-weekly' && 'NFM Weekly Summary'}
            {activeTab === 'daily-report' && 'Daily Report Summary'}
          </h3>
          {activeTab === 'nfm-weekly' && (
            <p className="text-slate-400">Weekly Production Period: Mon, 30 Jun 2025 07:00 - Mon, 07 Jul 2025 07:00</p>
          )}
          {activeTab === 'daily-report' && (
            <p className="text-slate-400">Daily Production Period: Thu, 18 Jul 2025 07:00 - Fri, 18 Jul 2025 07:00</p>
          )}
        </div>

        {/* Export Buttons */}
        <div className="flex justify-end space-x-3">
          <Button
            onClick={handlePrint}
            className="bg-red-800 hover:bg-red-700 text-white px-6 py-2 rounded"
          >
            <Printer className="h-4 w-4 mr-2" />
            PRINT
          </Button>
          <Button
            onClick={handleExportCSV}
            className="bg-red-800 hover:bg-red-700 text-white px-6 py-2 rounded"
          >
            <Download className="h-4 w-4 mr-2" />
            EXPORT TO CSV
          </Button>
        </div>

        {/* Data Table - NFM Style */}
        <div className="bg-slate-950/50 rounded-lg border border-slate-700/30 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-red-800">
                {getColumns().map((column, index) => (
                  <th key={index} className="px-4 py-3 text-left text-white font-medium">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {getCurrentData().map((row, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-slate-900/50' : 'bg-slate-800/50'}>
                  {getColumns().map((column, colIndex) => (
                    <td key={colIndex} className="px-4 py-3 text-slate-300">
                      {column === 'Batch Name' && row.batchName}
                      {column === 'Product Name' && row.productName}
                      {column === 'No Of Batches' && row.noOfBatches}
                      {column === 'Sum SP' && row.sumSP?.toFixed(2)}
                      {column === 'Sum Act' && row.sumAct?.toFixed(2)}
                      {column === 'Err Kg' && row.err?.toFixed(2)}
                      {column === 'Err %' && (
                        <span className={`font-medium ${
                          (row.errPercent || 0) > 0 ? 'text-red-400' : 
                          (row.errPercent || 0) < 0 ? 'text-green-400' : 'text-slate-300'
                        }`}>
                          {row.errPercent?.toFixed(2)}%
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination - NFM Style */}
        <div className="flex justify-between items-center">
          <div className="text-slate-400">
            Rows per page: 
            <Select defaultValue="10">
              <SelectTrigger className="w-16 bg-slate-800 border-slate-600 ml-2">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10</SelectItem>
                <SelectItem value="25">25</SelectItem>
                <SelectItem value="50">50</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="text-slate-400">
            1-10 of {getCurrentData().length}
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}