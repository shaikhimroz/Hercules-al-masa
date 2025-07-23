import React, { useState } from 'react'
import { cn } from '../../lib/utils'

interface MatrixInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string
  error?: string
  variant?: 'default' | 'cyberpunk' | 'minimal'
  showGlow?: boolean
  onChange?: (value: string) => void
}

export function MatrixInput({
  label,
  error,
  variant = 'cyberpunk',
  showGlow = true,
  className,
  onChange,
  ...props
}: MatrixInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const [value, setValue] = useState(props.value || '')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setValue(newValue)
    onChange?.(newValue)
  }

  const variantClasses = {
    default: 'bg-slate-900/50 border-slate-600 text-slate-200 focus:border-cyan-500',
    cyberpunk: 'bg-transparent border-cyan-500/50 text-cyan-400 focus:border-cyan-400 focus:bg-cyan-500/5',
    minimal: 'bg-slate-800/30 border-slate-700 text-slate-300 focus:border-slate-500'
  }

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-slate-300">
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          {...props}
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={cn(
            'w-full px-3 py-2 border rounded-lg transition-all duration-200 font-mono placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-cyan-500',
            variantClasses[variant],
            isFocused && showGlow && 'shadow-lg shadow-cyan-500/20',
            error && 'border-red-500 text-red-400',
            className
          )}
        />
        
        {/* Matrix-style border animation */}
        {isFocused && variant === 'cyberpunk' && (
          <>
            <div className="absolute inset-0 rounded-lg border border-cyan-400 animate-pulse pointer-events-none" />
            <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent opacity-50 blur-sm pointer-events-none" />
          </>
        )}
      </div>
      
      {error && (
        <p className="text-sm text-red-400 font-medium">
          {error}
        </p>
      )}
    </div>
  )
}