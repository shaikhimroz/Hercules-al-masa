import { TrendingUp, Zap, Droplets, AlertTriangle, Activity, Shield } from "lucide-react";
import { useEffect, useRef } from "react";

// Mini chart component for sparklines
function MiniChart({ data, color, height = 40 }: { data: number[]; color: string; height?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height: canvasHeight } = canvas;
    ctx.clearRect(0, 0, width, canvasHeight);

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();

    data.forEach((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = canvasHeight - ((value - min) / range) * canvasHeight;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.stroke();

    // Add glow effect
    ctx.shadowColor = color;
    ctx.shadowBlur = 3;
    ctx.stroke();
  }, [data, color]);

  return <canvas ref={canvasRef} width={120} height={height} className="w-full" />;
}

export function LeftDashboardPanel() {
  // Generate sample time series data
  const generateSparklineData = (base: number, variance: number) => {
    return Array.from({ length: 20 }, (_, i) => 
      base + Math.sin(i * 0.5) * variance + (Math.random() - 0.5) * variance * 0.3
    );
  };

  const systemMetrics = [
    { 
      label: "Network Latency", 
      value: "12ms", 
      color: "#10b981", 
      data: generateSparklineData(12, 3),
      trend: "down"
    },
    { 
      label: "Data Throughput", 
      value: "89.2 MB/s", 
      color: "#06b6d4", 
      data: generateSparklineData(89, 15),
      trend: "up"
    },
    { 
      label: "System Load", 
      value: "34%", 
      color: "#3b82f6", 
      data: generateSparklineData(34, 8),
      trend: "stable"
    },
    { 
      label: "Error Rate", 
      value: "0.02%", 
      color: "#22c55e", 
      data: generateSparklineData(0.02, 0.01),
      trend: "down"
    }
  ];

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Real-time System Health with Charts */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="w-5 h-5 text-emerald-400" />
          <h3 className="text-emerald-400 font-semibold">System Health</h3>
        </div>
        
        <div className="space-y-4">
          {systemMetrics.map((metric, index) => (
            <div key={index} className="bg-slate-800/30 rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-300 text-sm font-medium">{metric.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-white font-mono text-sm font-bold">{metric.value}</span>
                  <div className={`w-2 h-2 rounded-full animate-pulse`} 
                       style={{ backgroundColor: metric.color }}></div>
                </div>
              </div>
              <div className="h-8">
                <MiniChart data={metric.data} color={metric.color} height={32} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Critical Alerts Console */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h3 className="text-amber-400 font-semibold">Alert Console</h3>
        </div>
        
        <div className="space-y-2">
          {[
            { facility: "Jeddah", message: "High pressure detected", severity: "warning", time: "2m ago" },
            { facility: "Al-Khobar", message: "Maintenance required", severity: "info", time: "5m ago" },
            { facility: "Riyadh", message: "Optimal performance", severity: "success", time: "1m ago" }
          ].map((alert, index) => (
            <div key={index} className="bg-slate-800/50 rounded-lg p-2 border-l-2 border-amber-400/50">
              <div className="flex items-center justify-between">
                <span className="text-slate-200 text-xs font-medium">{alert.facility}</span>
                <span className="text-slate-400 text-xs">{alert.time}</span>
              </div>
              <p className="text-slate-300 text-xs mt-1">{alert.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Metrics with Circular Progress */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50 flex-1">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <h3 className="text-cyan-400 font-semibold">Performance</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Droplets, label: "Flow Rate", value: 85, max: 100, display: "2.4k L/s", color: "#3b82f6" },
            { icon: Zap, label: "Power", value: 68, max: 100, display: "847 kW", color: "#eab308" },
            { icon: Shield, label: "Quality", value: 99, max: 100, display: "98.7%", color: "#22c55e" },
            { icon: Activity, label: "Uptime", value: 100, max: 100, display: "99.9%", color: "#10b981" }
          ].map((metric, index) => {
            const circumference = 2 * Math.PI * 18;
            const strokeDasharray = circumference;
            const strokeDashoffset = circumference - (metric.value / metric.max) * circumference;
            
            return (
              <div key={index} className="bg-slate-800/30 rounded-lg p-3 text-center relative">
                <div className="relative mx-auto w-12 h-12 mb-2">
                  <svg className="w-12 h-12 transform -rotate-90" viewBox="0 0 40 40">
                    <circle
                      cx="20"
                      cy="20"
                      r="18"
                      stroke="rgb(71, 85, 105)"
                      strokeWidth="2"
                      fill="none"
                    />
                    <circle
                      cx="20"
                      cy="20"
                      r="18"
                      stroke={metric.color}
                      strokeWidth="2"
                      fill="none"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      className="transition-all duration-1000 ease-out"
                      style={{ filter: `drop-shadow(0 0 4px ${metric.color})` }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <metric.icon className="w-4 h-4" style={{ color: metric.color }} />
                  </div>
                </div>
                <div className="text-white text-sm font-bold font-mono">
                  {metric.display}
                </div>
                <div className="text-slate-300 text-xs mt-1">{metric.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}