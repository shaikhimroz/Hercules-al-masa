import React, { useEffect, useRef } from 'react'
import { cn } from '../../lib/utils'
import type { ChartConfig } from '../../types'

export function DataVisualization({
  type,
  data,
  theme = 'cyberpunk',
  animateOnLoad = true,
  interactive = true,
  showGrid = true,
  showLegend = false,
  className
}: ChartConfig & { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const themeColors = {
    cyberpunk: {
      primary: '#00ffff',
      secondary: '#00ff88',
      accent: '#ff8000',
      background: 'rgba(15, 23, 42, 0.5)',
      grid: 'rgba(0, 255, 255, 0.1)',
      text: '#e2e8f0'
    },
    minimal: {
      primary: '#3b82f6',
      secondary: '#10b981',
      accent: '#f59e0b',
      background: 'rgba(255, 255, 255, 0.05)',
      grid: 'rgba(255, 255, 255, 0.1)',
      text: '#d1d5db'
    },
    holographic: {
      primary: '#4fa8da',
      secondary: '#8000ff',
      accent: '#ff00ff',
      background: 'rgba(138, 43, 226, 0.1)',
      grid: 'rgba(79, 168, 218, 0.2)',
      text: '#e2e8f0'
    }
  }

  const colors = themeColors[theme]

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      canvas.style.width = rect.width + 'px'
      canvas.style.height = rect.height + 'px'
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const padding = 40
    const chartWidth = canvas.width / window.devicePixelRatio - padding * 2
    const chartHeight = canvas.height / window.devicePixelRatio - padding * 2

    const drawChart = (progress = 1) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Background
      ctx.fillStyle = colors.background
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Grid
      if (showGrid) {
        ctx.strokeStyle = colors.grid
        ctx.lineWidth = 1
        
        // Vertical lines
        for (let i = 0; i <= 10; i++) {
          const x = padding + (chartWidth / 10) * i
          ctx.beginPath()
          ctx.moveTo(x, padding)
          ctx.lineTo(x, padding + chartHeight)
          ctx.stroke()
        }
        
        // Horizontal lines
        for (let i = 0; i <= 10; i++) {
          const y = padding + (chartHeight / 10) * i
          ctx.beginPath()
          ctx.moveTo(padding, y)
          ctx.lineTo(padding + chartWidth, y)
          ctx.stroke()
        }
      }

      if (data.length === 0) return

      const maxValue = Math.max(...data.map(d => d.y))
      const minValue = Math.min(...data.map(d => d.y))
      const valueRange = maxValue - minValue || 1

      switch (type) {
        case 'line':
        case 'area':
          ctx.strokeStyle = colors.primary
          ctx.lineWidth = 2
          ctx.beginPath()

          data.forEach((point, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index
            const y = padding + chartHeight - ((point.y - minValue) / valueRange) * chartHeight
            
            if (index === 0) {
              ctx.moveTo(x, y)
            } else {
              ctx.lineTo(x, y)
            }
          })

          ctx.stroke()

          if (type === 'area') {
            ctx.lineTo(padding + chartWidth, padding + chartHeight)
            ctx.lineTo(padding, padding + chartHeight)
            ctx.closePath()
            ctx.fillStyle = colors.primary + '20'
            ctx.fill()
          }

          // Data points
          ctx.fillStyle = colors.primary
          data.forEach((point, index) => {
            const x = padding + (chartWidth / (data.length - 1)) * index
            const y = padding + chartHeight - ((point.y - minValue) / valueRange) * chartHeight
            
            ctx.beginPath()
            ctx.arc(x, y, 3, 0, Math.PI * 2)
            ctx.fill()
            
            // Glow effect
            ctx.shadowBlur = 10
            ctx.shadowColor = colors.primary
            ctx.fill()
            ctx.shadowBlur = 0
          })
          break

        case 'bar':
          const barWidth = chartWidth / data.length * 0.8
          const barSpacing = chartWidth / data.length * 0.2

          data.forEach((point, index) => {
            const x = padding + index * (chartWidth / data.length) + barSpacing / 2
            const barHeight = ((point.y - minValue) / valueRange) * chartHeight * progress
            const y = padding + chartHeight - barHeight

            ctx.fillStyle = point.color || colors.primary
            ctx.fillRect(x, y, barWidth, barHeight)
            
            // Glow effect
            ctx.shadowBlur = 8
            ctx.shadowColor = point.color || colors.primary
            ctx.fillRect(x, y, barWidth, barHeight)
            ctx.shadowBlur = 0
          })
          break

        case 'donut':
          const centerX = canvas.width / window.devicePixelRatio / 2
          const centerY = canvas.height / window.devicePixelRatio / 2
          const radius = Math.min(chartWidth, chartHeight) / 3
          const innerRadius = radius * 0.6

          let currentAngle = -Math.PI / 2
          const total = data.reduce((sum, d) => sum + d.y, 0)

          data.forEach((point, index) => {
            const sliceAngle = (point.y / total) * 2 * Math.PI * progress
            
            ctx.beginPath()
            ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle)
            ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true)
            ctx.closePath()
            
            ctx.fillStyle = point.color || colors.primary
            ctx.fill()
            
            currentAngle += sliceAngle
          })
          break

        case 'sparkline':
          ctx.strokeStyle = colors.primary
          ctx.lineWidth = 1.5
          ctx.beginPath()

          data.forEach((point, index) => {
            const x = (chartWidth / (data.length - 1)) * index
            const y = chartHeight - ((point.y - minValue) / valueRange) * chartHeight
            
            if (index === 0) {
              ctx.moveTo(x, y)
            } else {
              ctx.lineTo(x, y)
            }
          })

          ctx.stroke()
          break
      }
    }

    if (animateOnLoad) {
      let animationProgress = 0
      const animate = () => {
        animationProgress += 0.02
        drawChart(Math.min(animationProgress, 1))
        
        if (animationProgress < 1) {
          requestAnimationFrame(animate)
        }
      }
      animate()
    } else {
      drawChart(1)
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [data, type, theme, animateOnLoad, showGrid])

  return (
    <div ref={containerRef} className={cn('w-full h-full relative', className)}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ imageRendering: 'auto' }}
      />
      
      {showLegend && data.some(d => d.label) && (
        <div className="absolute top-2 right-2 space-y-1">
          {data.filter(d => d.label).map((point, index) => (
            <div key={index} className="flex items-center gap-2 text-xs">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: point.color || colors.primary }}
              />
              <span className="text-slate-300">{point.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}