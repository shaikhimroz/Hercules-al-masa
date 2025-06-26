import { useEffect, useRef } from "react";

// Real-time water quality trend chart
function WaterQualityTrend({ 
  data, 
  color, 
  width = 200, 
  height = 80 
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

    // Draw trend line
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
    ctx.shadowBlur = 6;
    ctx.stroke();

    // Fill area under curve
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, color + '40');
    gradient.addColorStop(1, color + '05');
    
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
  }, [data, color, width, height]);

  return <canvas ref={canvasRef} width={width} height={height} className="w-full h-full" />;
}

// Radial quality indicator
function QualityRadial({ 
  value, 
  max, 
  color, 
  size = 60 
}: { 
  value: number; 
  max: number; 
  color: string; 
  size?: number; 
}) {
  const percentage = (value / max) * 100;
  const radius = size / 2 - 4;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        className="transform -rotate-90"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgb(71, 85, 105)"
          strokeWidth="3"
          fill="none"
          opacity="0.3"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth="3"
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
          style={{ filter: `drop-shadow(0 0 4px ${color})` }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold text-white">{value.toFixed(1)}</span>
      </div>
    </div>
  );
}

export function WaterQualityCharts() {
  // Generate realistic water quality data
  const phData = Array.from({ length: 12 }, (_, i) => 
    7.2 + Math.sin(i * 0.5) * 0.3 + (Math.random() - 0.5) * 0.2
  );
  
  const turbidityData = Array.from({ length: 12 }, (_, i) => 
    0.8 + Math.sin(i * 0.4) * 0.2 + (Math.random() - 0.5) * 0.1
  );
  
  const chlorineData = Array.from({ length: 12 }, (_, i) => 
    1.5 + Math.sin(i * 0.6) * 0.3 + (Math.random() - 0.5) * 0.2
  );

  return (
    <>
      {/* Water Quality Monitoring - Moved to top right below flow rate */}
      <div className="absolute top-20 right-4 z-20 w-64">
        <div className="bg-slate-900/98 backdrop-blur-lg rounded-2xl p-3 border border-blue-500/25 shadow-2xl">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h3 className="text-blue-400 text-xs font-bold">Water Quality</h3>
                <p className="text-slate-400 text-xs">Real-time Monitoring</p>
              </div>
            </div>
            <div className="text-blue-400 text-xs font-mono bg-blue-500/10 px-1.5 py-0.5 rounded">LIVE</div>
          </div>
          
          <div className="space-y-2">
            <div className="bg-gradient-to-r from-slate-800/60 to-slate-800/30 rounded-lg p-2 border border-slate-700/30">
              <div className="flex items-center justify-between mb-1">
                <span className="text-slate-200 text-xs font-medium">pH Level</span>
                <span className="text-blue-400 text-xs font-bold font-mono">7.3</span>
              </div>
              <WaterQualityTrend data={phData} color="#3b82f6" width={210} height={25} />
              <div className="text-slate-400 text-xs mt-1">Range: 6.5 - 8.5</div>
            </div>
            
            <div className="bg-gradient-to-r from-slate-800/60 to-slate-800/30 rounded-lg p-2 border border-slate-700/30">
              <div className="flex items-center justify-between mb-1">
                <span className="text-slate-200 text-xs font-medium">Turbidity</span>
                <span className="text-emerald-400 text-xs font-bold font-mono">0.9 NTU</span>
              </div>
              <WaterQualityTrend data={turbidityData} color="#10b981" width={210} height={25} />
              <div className="text-slate-400 text-xs mt-1">Target: &lt; 1.0 NTU</div>
            </div>
          </div>
        </div>
      </div>

      {/* Treatment Efficiency - Moved below Water Quality */}
      <div className="absolute top-48 right-4 z-20 w-64">
        <div className="bg-slate-900/98 backdrop-blur-lg rounded-2xl p-3 border border-emerald-500/25 shadow-2xl">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h3 className="text-emerald-400 text-xs font-bold">Treatment Efficiency</h3>
                <p className="text-slate-400 text-xs">Process Performance</p>
              </div>
            </div>
            <div className="text-emerald-400 text-xs font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded">97.1%</div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/30 rounded-lg p-2 text-center border border-slate-700/30">
              <QualityRadial value={96.8} max={100} color="#10b981" size={35} />
              <div className="text-slate-200 text-xs font-medium mt-1">Filtration</div>
              <div className="text-emerald-400 text-xs font-bold">96.8%</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/30 rounded-lg p-2 text-center border border-slate-700/30">
              <QualityRadial value={94.2} max={100} color="#06b6d4" size={35} />
              <div className="text-slate-200 text-xs font-medium mt-1">Purification</div>
              <div className="text-cyan-400 text-xs font-bold">94.2%</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/30 rounded-lg p-2 text-center border border-slate-700/30">
              <QualityRadial value={98.5} max={100} color="#8b5cf6" size={35} />
              <div className="text-slate-200 text-xs font-medium mt-1">Disinfection</div>
              <div className="text-purple-400 text-xs font-bold">98.5%</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/30 rounded-lg p-2 text-center border border-slate-700/30">
              <QualityRadial value={97.1} max={100} color="#f59e0b" size={35} />
              <div className="text-slate-200 text-xs font-medium mt-1">Conditioning</div>
              <div className="text-amber-400 text-xs font-bold">97.1%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Chemical Dosing - Fixed Positioning */}
      <div className="absolute bottom-4 left-4 z-20 w-72">
        <div className="bg-slate-900/98 backdrop-blur-lg rounded-2xl p-4 border border-purple-500/25 shadow-2xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h3 className="text-purple-400 text-xs font-bold">Chemical Dosing</h3>
                <p className="text-slate-400 text-xs">Automated Control</p>
              </div>
            </div>
            <div className="text-purple-400 text-xs font-mono bg-purple-500/10 px-2 py-0.5 rounded">AUTO</div>
          </div>
          
          <div className="space-y-2">
            {[
              { name: "Chlorine", level: 85, color: "#06b6d4", unit: "ppm", target: "1.0-2.0" },
              { name: "Coagulant", level: 72, color: "#8b5cf6", unit: "mg/L", target: "15-25" },
              { name: "pH Adjuster", level: 91, color: "#f59e0b", unit: "mg/L", target: "5-15" }
            ].map((chemical, index) => (
              <div key={index} className="bg-gradient-to-r from-slate-800/60 to-slate-800/30 rounded-lg p-2 border border-slate-700/30">
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <span className="text-slate-200 text-xs font-medium">{chemical.name}</span>
                    <div className="text-slate-400 text-xs">Target: {chemical.target} {chemical.unit}</div>
                  </div>
                  <span className="text-xs font-bold font-mono" style={{ color: chemical.color }}>
                    {chemical.level}%
                  </span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className="h-1.5 rounded-full transition-all duration-1000 relative"
                    style={{ 
                      width: `${chemical.level}%`,
                      backgroundColor: chemical.color,
                      boxShadow: `0 0 6px ${chemical.color}60`
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Production Analytics - Fixed Positioning */}
      <div className="absolute bottom-4 right-4 z-20 w-64">
        <div className="bg-slate-900/98 backdrop-blur-lg rounded-2xl p-4 border border-cyan-500/25 shadow-2xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h3 className="text-cyan-400 text-xs font-bold">Production Analytics</h3>
                <p className="text-slate-400 text-xs">Performance Metrics</p>
              </div>
            </div>
            <div className="text-cyan-400 text-xs font-mono bg-cyan-500/10 px-2 py-0.5 rounded">LIVE</div>
          </div>
          
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-slate-800/60 to-slate-800/30 rounded-lg p-2 border border-slate-700/30">
              <div className="flex items-center justify-between mb-1">
                <span className="text-slate-200 text-xs font-medium">Daily Output</span>
                <span className="text-cyan-400 text-xs font-bold font-mono">18.4M L</span>
              </div>
              <WaterQualityTrend data={chlorineData} color="#06b6d4" width={220} height={25} />
              <div className="text-slate-400 text-xs mt-1">Target: 20.0M L/day</div>
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/30 rounded-lg p-2 text-center border border-slate-700/30">
                <div className="text-emerald-400 text-sm font-bold font-mono">94.2%</div>
                <div className="text-slate-200 text-xs font-medium">Efficiency</div>
                <div className="text-slate-400 text-xs">Target: 95%</div>
              </div>
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/30 rounded-lg p-2 text-center border border-slate-700/30">
                <div className="text-blue-400 text-sm font-bold font-mono">2.1k</div>
                <div className="text-slate-200 text-xs font-medium">L/min</div>
                <div className="text-slate-400 text-xs">Current</div>
              </div>
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-800/30 rounded-lg p-2 text-center border border-slate-700/30">
                <div className="text-purple-400 text-sm font-bold font-mono">99.8%</div>
                <div className="text-slate-200 text-xs font-medium">Uptime</div>
                <div className="text-slate-400 text-xs">24h Avg</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}