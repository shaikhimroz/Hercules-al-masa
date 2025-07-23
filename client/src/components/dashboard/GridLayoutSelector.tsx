import React from 'react'
import { Grid3x3, Grid2x2, LayoutGrid, Layout } from 'lucide-react'
import { cn } from '@/lib/utils'

interface GridLayoutSelectorProps {
  value: 'auto' | '2x2' | '3x3' | '4x4' | 'custom'
  onChange: (layout: 'auto' | '2x2' | '3x3' | '4x4' | 'custom') => void
}

const LAYOUT_OPTIONS = [
  {
    id: 'auto' as const,
    label: 'Auto',
    description: 'Responsive layout',
    icon: <Layout size={16} />
  },
  {
    id: '2x2' as const,
    label: '2×2',
    description: '2 columns',
    icon: <Grid2x2 size={16} />
  },
  {
    id: '3x3' as const,
    label: '3×3',
    description: '3 columns',
    icon: <Grid3x3 size={16} />
  },
  {
    id: '4x4' as const,
    label: '4×4',
    description: '4 columns',
    icon: <LayoutGrid size={16} />
  },
  {
    id: 'custom' as const,
    label: 'Custom',
    description: 'Advanced grid',
    icon: <LayoutGrid size={16} />
  }
]

export function GridLayoutSelector({ value, onChange }: GridLayoutSelectorProps) {
  return (
    <div className="flex items-center gap-1 bg-slate-800/50 rounded-lg p-1 border border-slate-700/50">
      {LAYOUT_OPTIONS.map((option) => (
        <button
          key={option.id}
          onClick={() => onChange(option.id)}
          className={cn(
            'px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 flex items-center gap-2',
            value === option.id
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
              : 'text-slate-400 hover:text-slate-300 hover:bg-slate-700/50'
          )}
          title={option.description}
        >
          {option.icon}
          <span className="hidden sm:inline">{option.label}</span>
        </button>
      ))}
    </div>
  )
}