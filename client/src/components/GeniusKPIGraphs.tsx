import { useEffect, useRef } from "react";
import { TrendingUp, Droplets, Zap, Activity, AlertTriangle, Award } from "lucide-react";

// Sparkline chart component
function SparklineChart({ 
  data, 
  color, 
  width = 100, 
  height = 40 
}: { 
  data: number[]; 
  color: string; 
  width?: number; 
  height?: number; 
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    // Create gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, color + '60');
    gradient.addColorStop(1, color + '10');

    // Draw area under curve
    ctx.beginPath();
    ctx.moveTo(0, height);
    data.forEach((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      ctx.lineTo(x, y);
    });
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw line
    ctx.beginPath();
    data.forEach((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Add glow effect
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.stroke();
  }, [data, color, width, height]);

  return <canvas ref={canvasRef} width={width} height={height} className="rounded" />;
}

// Radial progress with animated fill
function RadialProgress({ 
  value, 
  max = 100, 
  color, 
  size = 80,
  strokeWidth = 8 
}: { 
  value: number; 
  max?: number; 
  color: string; 
  size?: number;
  strokeWidth?: number;
}) {
  const percentage = (value / max) * 100;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        className="transform -rotate-90"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgb(51, 65, 85)"
          strokeWidth={strokeWidth}
          fill="none"
          opacity="0.3"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
          style={{ 
            filter: `drop-shadow(0 0 6px ${color})`,
            strokeLinecap: 'round'
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white font-bold text-lg font-mono">
          {Math.round(percentage)}%
        </span>
      </div>
    </div>
  );
}

// Wave animation for water-related metrics
function WaveChart({ 
  level, 
  color, 
  width = 120, 
  height = 60 
}: { 
  level: number; 
  color: string; 
  width?: number; 
  height?: number; 
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const waveHeight = height * (level / 100);
      const amplitude = 8;
      const frequency = 0.02;

      // Create gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, color + '80');
      gradient.addColorStop(1, color + '20');

      // Draw wave
      ctx.beginPath();
      ctx.moveTo(0, height);
      
      for (let x = 0; x <= width; x++) {
        const y = height - waveHeight + Math.sin(x * frequency + time) * amplitude;
        ctx.lineTo(x, y);
      }
      
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Add second wave for depth
      ctx.beginPath();
      ctx.moveTo(0, height);
      
      for (let x = 0; x <= width; x++) {
        const y = height - waveHeight + Math.sin(x * frequency * 1.5 + time * 1.2) * (amplitude * 0.6);
        ctx.lineTo(x, y);
      }
      
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = color + '40';
      ctx.fill();

      time += 0.05;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [level, color, width, height]);

  return <canvas ref={canvasRef} width={width} height={height} className="rounded-lg" />;
}

// Pulse indicator for alerts
function PulseIndicator({ 
  count, 
  color, 
  isActive = true 
}: { 
  count: number; 
  color: string; 
  isActive?: boolean; 
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <div 
          className={`w-4 h-4 rounded-full ${isActive ? 'animate-pulse' : ''}`}
          style={{ backgroundColor: color }}
        ></div>
        {isActive && (
          <div 
            className="absolute inset-0 w-4 h-4 rounded-full animate-ping"
            style={{ backgroundColor: color }}
          ></div>
        )}
      </div>
      <span className="text-2xl font-bold font-mono text-white">{count}</span>
    </div>
  );
}

export function GeniusKPIGraphs() {
  // Sample trend data
  const outputTrend = [18.2, 18.5, 18.1, 18.8, 18.4, 18.6, 18.4, 18.7, 18.4, 18.5, 18.3, 18.4];
  const efficiencyTrend = [94, 95, 93, 96, 95, 97, 94, 95, 96, 95, 94, 95];
  const energyTrend = [87, 89, 85, 91, 88, 90, 87, 89, 88, 87, 86, 88];

  return (
    <div className="grid grid-cols-6 gap-4">
      {/* Total Output with Sparkline */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-blue-500/30">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-xs font-medium uppercase tracking-wide">Total Output</span>
          </div>
          <TrendingUp className="w-4 h-4 text-green-400" />
        </div>
        <div className="text-2xl font-bold text-white font-mono mb-2">18.4M L</div>
        <SparklineChart data={outputTrend} color="#3b82f6" width={140} height={30} />
        <div className="text-xs text-green-400 mt-1">↗ +2.3% vs yesterday</div>
      </div>

      {/* AVG Efficiency with Radial Progress */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-green-500/30">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-4 h-4 text-green-400" />
          <span className="text-green-400 text-xs font-medium uppercase tracking-wide">AVG Efficiency</span>
        </div>
        <div className="flex items-center justify-between">
          <RadialProgress value={95} color="#10b981" size={70} strokeWidth={6} />
          <div className="text-right">
            <div className="text-lg font-bold text-white font-mono">95%</div>
            <SparklineChart data={efficiencyTrend} color="#10b981" width={80} height={20} />
          </div>
        </div>
      </div>

      {/* Energy Usage with Wave Animation */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-amber-500/30">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4 text-amber-400" />
          <span className="text-amber-400 text-xs font-medium uppercase tracking-wide">Energy Usage</span>
        </div>
        <div className="text-2xl font-bold text-white font-mono mb-2">2.8 kWh</div>
        <WaveChart level={88} color="#f59e0b" width={140} height={40} />
        <div className="text-xs text-amber-400 mt-1">88% of daily budget</div>
      </div>

      {/* Facilities Status with Multi-indicator */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-cyan-500/30">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 text-xs font-medium uppercase tracking-wide">Facilities</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-green-400 text-sm">Online</span>
            <span className="text-green-400 font-bold font-mono">8</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-amber-400 text-sm">Warning</span>
            <span className="text-amber-400 font-bold font-mono">2</span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div className="h-2 bg-gradient-to-r from-green-400 to-cyan-400 rounded-full transition-all duration-1000" style={{ width: '80%' }}></div>
          </div>
        </div>
      </div>

      {/* Active Alerts with Pulse Animation */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-red-500/30">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-4 h-4 text-red-400" />
          <span className="text-red-400 text-xs font-medium uppercase tracking-wide">Alerts</span>
        </div>
        <div className="flex items-center justify-center h-16">
          <PulseIndicator count={3} color="#ef4444" isActive={true} />
        </div>
        <div className="text-xs text-red-400 text-center">2 critical, 1 warning</div>
      </div>

      {/* Quality Score with Achievement Badge */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-purple-500/30">
        <div className="flex items-center gap-2 mb-2">
          <Award className="w-4 h-4 text-purple-400" />
          <span className="text-purple-400 text-xs font-medium uppercase tracking-wide">Quality Score</span>
        </div>
        <div className="flex items-center justify-between">
          <RadialProgress value={98} color="#8b5cf6" size={70} strokeWidth={6} />
          <div className="text-right">
            <div className="text-lg font-bold text-purple-400 font-mono">Excellent</div>
            <div className="text-xs text-purple-300">ISO certified</div>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <div key={star} className="w-2 h-2 bg-purple-400 rounded-full"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}