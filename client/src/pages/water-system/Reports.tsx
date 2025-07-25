import { useState } from 'react'
import { WaterSystemLayout } from '@/components/water-system/WaterSystemLayout'

export function Reports() {
  return (
    <WaterSystemLayout 
      title="Reports" 
      subtitle="Production and batch reporting system"
    >
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white">Reports Page</h2>
          <p className="text-slate-400 mt-2">Ready to design from scratch</p>
        </div>
      </div>
    </WaterSystemLayout>
  )
}