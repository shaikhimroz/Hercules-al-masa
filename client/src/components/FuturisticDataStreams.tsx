import { useEffect, useRef } from "react";
import { Chart, registerables } from "chart.js";
import { chartColors } from "@/lib/chartUtils";

Chart.register(...registerables);

interface DataStreamProps {
  title: string;
  value: string;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
  sparklineData: number[];
}

function DataStreamCard({ title, value, unit, trend, color, sparklineData }: DataStreamProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    if (chartRef.current) {
      chartRef.current.destroy();
    }

    chartRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: Array.from({ length: sparklineData.length }, (_, i) => i),
        datasets: [{
          data: sparklineData,
          borderColor: color,
          backgroundColor: `${color}20`,
          tension: 0.4,
          fill: true,
          pointRadius: 0,
          borderWidth: 2,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { display: false },
          y: { display: false },
        },
        elements: {
          point: { radius: 0 },
        },
      },
    });

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
    };
  }, [sparklineData, color]);

  const getTrendIcon = () => {
    switch (trend) {
      case 'up': return '↗';
      case 'down': return '↘';
      default: return '→';
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up': return 'hsl(158, 100%, 50%)';
      case 'down': return 'hsl(0, 100%, 60%)';
      default: return 'hsl(45, 100%, 50%)';
    }
  };

  return (
    <div className="cyberpunk-card rounded-lg p-3 relative group hover:scale-105 transition-all duration-300">
      {/* Background circuit pattern */}
      <div className="absolute inset-0 cyber-grid opacity-20 rounded-lg"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex justify-between items-start mb-2">
          <div className="text-xs text-[hsl(180,100%,50%)] font-mono text-glow">
            {title}
          </div>
          <div 
            className="text-lg font-bold"
            style={{ color: getTrendColor() }}
          >
            {getTrendIcon()}
          </div>
        </div>

        {/* Main value */}
        <div className="flex items-baseline space-x-1 mb-2">
          <div 
            className="text-2xl font-bold text-matrix"
            style={{ color }}
          >
            {value}
          </div>
          <div className="text-xs text-gray-400 font-mono">{unit}</div>
        </div>

        {/* Sparkline */}
        <div className="h-8 mb-2">
          <canvas ref={canvasRef} className="w-full h-full" />
        </div>

        {/* Status indicator */}
        <div className="flex items-center space-x-2">
          <div 
            className="w-2 h-2 rounded-full animate-glow-pulse"
            style={{ backgroundColor: color }}
          />
          <div className="text-xs text-gray-300 font-mono">LIVE</div>
        </div>
      </div>
    </div>
  );
}

export function FuturisticDataStreams() {
  const generateSparkline = () => Array.from({ length: 12 }, () => Math.random() * 100 + 50);

  const dataStreams = [
    {
      title: "FLOW RATE",
      value: "2,847",
      unit: "L/min",
      trend: 'up' as const,
      color: chartColors.cyberBlue,
      sparklineData: generateSparkline(),
    },
    {
      title: "PRESSURE",
      value: "4.2",
      unit: "Bar",
      trend: 'stable' as const,
      color: chartColors.neonGreen,
      sparklineData: generateSparkline(),
    },
    {
      title: "TEMPERATURE",
      value: "22.5",
      unit: "°C",
      trend: 'down' as const,
      color: chartColors.neonAmber,
      sparklineData: generateSparkline(),
    },
    {
      title: "CONDUCTIVITY",
      value: "156",
      unit: "μS/cm",
      trend: 'up' as const,
      color: chartColors.cyberPurple,
      sparklineData: generateSparkline(),
    },
    {
      title: "pH LEVEL",
      value: "7.2",
      unit: "pH",
      trend: 'stable' as const,
      color: chartColors.electricBlue,
      sparklineData: generateSparkline(),
    },
    {
      title: "TURBIDITY",
      value: "0.3",
      unit: "NTU",
      trend: 'down' as const,
      color: chartColors.neonOrange,
      sparklineData: generateSparkline(),
    },
  ];

  return (
    <div className="cyberpunk-card rounded-lg p-3 h-full">
      <div className="text-sm text-[hsl(180,100%,50%)] mb-2 text-glow font-mono">
        REAL-TIME DATA STREAMS
      </div>
      <div className="grid grid-cols-6 gap-2">
        {dataStreams.map((stream, index) => (
          <div key={index} className="cyberpunk-card rounded p-3 text-center min-h-[80px] flex flex-col justify-center">
            <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-1">{stream.title}</div>
            <div className={`text-lg font-mono text-glow font-bold`} style={{ color: stream.color }}>
              {stream.value}
            </div>
            <div className="text-xs text-gray-400 font-mono">{stream.unit}</div>
            <div className="flex items-center justify-center mt-1">
              {stream.trend === 'up' && <span className="text-[hsl(158,100%,50%)] text-xs font-bold">↗</span>}
              {stream.trend === 'down' && <span className="text-[hsl(0,100%,50%)] text-xs font-bold">↘</span>}
              {stream.trend === 'stable' && <span className="text-[hsl(45,100%,50%)] text-xs font-bold">→</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}