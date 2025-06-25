import { useEffect, useRef } from "react";
import { TrendingUp, Droplets, Zap, Activity } from "lucide-react";

// Real-time line chart component
function RealTimeChart({ data, color, label }: { data: number[]; color: string; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    // Draw grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = (i / 4) * height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw line
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();

    data.forEach((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.stroke();

    // Add glow effect
    ctx.shadowColor = color;
    ctx.shadowBlur = 4;
    ctx.stroke();

    // Fill area under curve
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, color + '30');
    gradient.addColorStop(1, color + '05');
    ctx.fillStyle = gradient;
    ctx.fill();
  }, [data, color]);

  return (
    <div className="relative">
      <canvas ref={canvasRef} width={200} height={60} className="w-full h-full" />
      <div className="absolute top-1 left-2 text-xs text-slate-400 font-mono">{label}</div>
    </div>
  );
}

// KPI Card component
function KPICard({ 
  title, 
  value, 
  unit, 
  change, 
  color, 
  icon: Icon 
}: { 
  title: string; 
  value: string; 
  unit: string; 
  change: string; 
  color: string; 
  icon: any 
}) {
  return (
    <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/60 rounded-lg p-3 border border-slate-700/40 hover:border-slate-600/60 transition-all duration-300">
      <div className="flex items-center justify-between mb-2">
        <Icon className="w-4 h-4 text-slate-400" />
        <span className="text-xs font-medium" style={{ color }}>
          {change}
        </span>
      </div>
      <div className="text-white text-lg font-bold font-mono mb-1">{value}</div>
      <div className="flex items-center justify-between">
        <span className="text-slate-400 text-xs">{title}</span>
        <span className="text-slate-500 text-xs">{unit}</span>
      </div>
    </div>
  );
}

export function CenterMetricsPanel() {
  // Generate sample time series data
  const generateTrendData = (base: number, variance: number) => {
    return Array.from({ length: 24 }, (_, i) => 
      base + Math.sin(i * 0.3) * variance + (Math.random() - 0.5) * variance * 0.2
    );
  };

  const flowData = generateTrendData(2400, 300);
  const pressureData = generateTrendData(85, 15);
  const energyData = generateTrendData(850, 120);
  const qualityData = generateTrendData(94, 8);

  return (
    <div className="grid grid-cols-4 gap-3 mb-4">
      {/* Flow Rate Trend */}
      <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/80 rounded-xl p-3 border border-blue-500/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-sm font-semibold">Flow Rate</span>
            </div>
            <div className="text-blue-400 text-xs font-mono">+2.3%</div>
          </div>
          <div className="text-white text-xl font-bold font-mono mb-1">2.4k</div>
          <div className="text-slate-400 text-xs mb-2">L/s</div>
          <RealTimeChart data={flowData} color="#3b82f6" label="24h" />
        </div>
      </div>

      {/* Pressure Monitoring */}
      <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/80 rounded-xl p-3 border border-amber-500/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-amber-400" />
              <span className="text-amber-400 text-sm font-semibold">Pressure</span>
            </div>
            <div className="text-amber-400 text-xs font-mono">-0.8%</div>
          </div>
          <div className="text-white text-xl font-bold font-mono mb-1">85.2</div>
          <div className="text-slate-400 text-xs mb-2">PSI</div>
          <RealTimeChart data={pressureData} color="#f59e0b" label="24h" />
        </div>
      </div>

      {/* Energy Consumption */}
      <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/80 rounded-xl p-3 border border-emerald-500/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-semibold">Energy</span>
            </div>
            <div className="text-emerald-400 text-xs font-mono">+1.2%</div>
          </div>
          <div className="text-white text-xl font-bold font-mono mb-1">847</div>
          <div className="text-slate-400 text-xs mb-2">kW</div>
          <RealTimeChart data={energyData} color="#10b981" label="24h" />
        </div>
      </div>

      {/* Quality Score */}
      <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/80 rounded-xl p-3 border border-cyan-500/20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 text-sm font-semibold">Quality</span>
            </div>
            <div className="text-cyan-400 text-xs font-mono">+0.5%</div>
          </div>
          <div className="text-white text-xl font-bold font-mono mb-1">94.7</div>
          <div className="text-slate-400 text-xs mb-2">Score</div>
          <RealTimeChart data={qualityData} color="#06b6d4" label="24h" />
        </div>
      </div>
    </div>
  );
}