import { BarChart3, Gauge, MapPin, Clock, Database, Wifi } from "lucide-react";
import { useEffect, useRef } from "react";

// Simple circular progress component using SVG
function DonutChart({ percentage, color, size = 60 }: { percentage: number; color: string; size?: number }) {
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
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgb(71, 85, 105)"
          strokeWidth="3"
          fill="none"
          opacity="0.3"
        />
        {/* Progress circle */}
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
    </div>
  );
}

// Bar chart component
function MiniBarChart({ data, color }: { data: number[]; color: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    const max = Math.max(...data);
    const barWidth = width / data.length - 2;

    data.forEach((value, index) => {
      const barHeight = (value / max) * height;
      const x = index * (barWidth + 2);
      const y = height - barHeight;

      ctx.fillStyle = color;
      ctx.fillRect(x, y, barWidth, barHeight);
      
      // Add glow
      ctx.shadowColor = color;
      ctx.shadowBlur = 2;
      ctx.fillRect(x, y, barWidth, barHeight);
    });
  }, [data, color]);

  return <canvas ref={canvasRef} width={100} height={30} className="w-full" />;
}

export function RightDashboardPanel() {
  // Generate sample data for charts
  const dailyProductionData = [85, 92, 78, 95, 88, 91, 87, 83, 96, 89, 94, 90];
  const efficiencyData = [94, 92, 95, 91, 93, 96, 89, 94, 92, 95, 93, 94];

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Live Production Stats with Charts */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="w-5 h-5 text-blue-400" />
          <h3 className="text-blue-400 font-semibold">Production Stats</h3>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-slate-300 text-sm">Total Output</span>
            <span className="text-blue-400 font-mono text-lg font-bold">18.4M L</span>
          </div>
          
          {/* Daily Target with Donut Chart */}
          <div className="bg-slate-800/50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-300 text-sm font-medium">Daily Target</span>
              <span className="text-blue-400 text-sm font-bold">87%</span>
            </div>
            <div className="flex items-center gap-3">
              <DonutChart percentage={87} color="#3b82f6" size={50} />
              <div className="flex-1">
                <div className="text-xs text-slate-400 mb-1">12 hours remaining</div>
                <MiniBarChart data={dailyProductionData} color="#06b6d4" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="bg-slate-800/30 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center mb-1">
                <DonutChart percentage={85} color="#22c55e" size={40} />
              </div>
              <div className="text-green-400 font-mono text-sm font-bold">2.1k</div>
              <div className="text-slate-400 text-xs">L/min</div>
            </div>
            <div className="bg-slate-800/30 rounded-lg p-3 text-center">
              <div className="flex items-center justify-center mb-1">
                <DonutChart percentage={94} color="#f59e0b" size={40} />
              </div>
              <div className="text-amber-400 font-mono text-sm font-bold">94.2%</div>
              <div className="text-slate-400 text-xs">Efficiency</div>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Status Matrix with Visual Charts */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-5 h-5 text-emerald-400" />
          <h3 className="text-emerald-400 font-semibold">Regional Status</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {[
            { region: "Central", status: "optimal", facilities: 3, efficiency: 95, color: "#10b981" },
            { region: "Western", status: "warning", facilities: 3, efficiency: 78, color: "#f59e0b" },
            { region: "Eastern", status: "optimal", facilities: 3, efficiency: 92, color: "#10b981" },
            { region: "Northern", status: "normal", facilities: 1, efficiency: 87, color: "#3b82f6" }
          ].map((region, index) => (
            <div key={index} className="bg-slate-800/30 rounded-lg p-3 border border-slate-700/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-200 text-xs font-medium">{region.region}</span>
                <div className="w-2 h-2 rounded-full animate-pulse" 
                     style={{ backgroundColor: region.color }}></div>
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <DonutChart percentage={region.efficiency} color={region.color} size={32} />
                <div className="flex-1">
                  <div className="text-white text-xs font-bold">{region.efficiency}%</div>
                  <div className="text-slate-400 text-xs">Efficiency</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="text-slate-400 text-xs">{region.facilities} facilities</div>
                <div className="text-xs font-medium capitalize" 
                     style={{ color: region.color }}>{region.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Advanced 3D Analytics Charts */}
      <div className="space-y-3">
        {/* Treatment Efficiency 3D Radar */}
        <div className="bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-lg border border-slate-700/50 rounded-xl p-3 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Gauge className="w-4 h-4 text-emerald-400" />
              <h4 className="text-emerald-400 font-semibold text-sm">Treatment Efficiency</h4>
            </div>
            
            <div className="relative h-20 flex items-center justify-between">
              {/* 3D Hexagonal Radar Chart */}
              <svg className="w-16 h-16" viewBox="0 0 100 100">
                {/* Hexagon Grid */}
                {[1, 0.75, 0.5, 0.25].map((scale, index) => (
                  <polygon
                    key={index}
                    points="50,10 85,32.5 85,67.5 50,90 15,67.5 15,32.5"
                    fill="none"
                    stroke="rgba(148, 163, 184, 0.1)"
                    strokeWidth="0.5"
                    transform={`scale(${scale}) translate(${50 * (1 - scale)}, ${50 * (1 - scale)})`}
                  />
                ))}
                
                {/* Radar Lines */}
                {Array.from({ length: 6 }, (_, i) => {
                  const angle = (i * 60) - 90;
                  const radian = (angle * Math.PI) / 180;
                  const x = 50 + 35 * Math.cos(radian);
                  const y = 50 + 35 * Math.sin(radian);
                  return (
                    <line
                      key={i}
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      stroke="rgba(148, 163, 184, 0.1)"
                      strokeWidth="0.5"
                    />
                  );
                })}
                
                {/* Data Polygon */}
                <polygon
                  points="50,17 72,34 68,63 50,77 32,63 28,34"
                  fill="rgba(16, 185, 129, 0.2)"
                  stroke="rgb(16, 185, 129)"
                  strokeWidth="1.5"
                  className="animate-pulse"
                />
                
                {/* Data Points */}
                {[[50,17], [72,34], [68,63], [50,77], [32,63], [28,34]].map((point, i) => (
                  <circle
                    key={i}
                    cx={point[0]}
                    cy={point[1]}
                    r="1"
                    fill="rgb(16, 185, 129)"
                    className="animate-ping"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </svg>
              
              {/* Stats */}
              <div className="flex-1 space-y-1 ml-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Filtration</span>
                  <span className="text-xs text-emerald-400 font-mono font-bold">96.7%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Purification</span>
                  <span className="text-xs text-cyan-400 font-mono font-bold">94.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Disinfection</span>
                  <span className="text-xs text-blue-400 font-mono font-bold">98.1%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chemical Dosing Status */}
        <div className="bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-lg border border-slate-700/50 rounded-xl p-3 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-orange-500/5"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-yellow-400" />
              <h4 className="text-yellow-400 font-semibold text-sm">Chemical Dosing</h4>
            </div>
            
            <div className="space-y-2">
              {[
                { name: 'Chlorine', level: 85, color: '#22c55e', rate: '0.5 ppm' },
                { name: 'Coagulant', level: 72, color: '#a855f7', rate: '1.2 mg/L' },
                { name: 'pH Adjuster', level: 91, color: '#f59e0b', rate: '0.8 mg/L' }
              ].map((chemical, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 flex-1">
                    <div className="text-xs text-slate-300 font-mono w-16">{chemical.name}</div>
                    <div className="w-12 h-1 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all duration-1000"
                        style={{ 
                          width: `${chemical.level}%`,
                          backgroundColor: chemical.color,
                          boxShadow: `0 0 4px ${chemical.color}60`
                        }}
                      ></div>
                    </div>
                  </div>
                  <div 
                    className="text-xs font-mono font-bold"
                    style={{ color: chemical.color }}
                  >
                    {chemical.rate}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Performance Matrix */}
        <div className="bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-lg border border-slate-700/50 rounded-xl p-3 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-pink-500/5"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-red-400" />
              <h4 className="text-red-400 font-semibold text-sm">System Performance</h4>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              {[
                { metric: 'MTBF', value: '2.4k', unit: 'h', color: '#10b981' },
                { metric: 'Uptime', value: '99.8', unit: '%', color: '#3b82f6' },
                { metric: 'Alerts', value: '3', unit: 'active', color: '#f59e0b' },
                { metric: 'Energy', value: '847', unit: 'kWh', color: '#a855f7' }
              ].map((item, index) => (
                <div key={index} className="bg-slate-800/50 rounded-lg p-2 border border-slate-600/30">
                  <div className="text-center">
                    <div 
                      className="text-sm font-mono font-bold"
                      style={{ color: item.color }}
                    >
                      {item.value}
                    </div>
                    <div className="text-xs text-slate-400">{item.unit}</div>
                    <div className="text-xs text-slate-500 font-mono">{item.metric}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Network Connectivity Status */}
        <div className="bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-lg border border-slate-700/50 rounded-xl p-3 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Wifi className="w-4 h-4 text-blue-400" />
              <h4 className="text-blue-400 font-semibold text-sm">Network Status</h4>
            </div>
            
            <div className="space-y-2">
              {[
                { node: 'Riyadh Hub', status: 'Online', latency: '12ms', color: '#22c55e' },
                { node: 'Remote Sites', status: 'Stable', latency: '28ms', color: '#3b82f6' },
                { node: 'Data Sync', status: 'Active', latency: '5ms', color: '#10b981' }
              ].map((network, index) => (
                <div key={index} className="flex items-center justify-between bg-slate-800/30 rounded-lg p-2">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-2 h-2 rounded-full animate-pulse"
                      style={{ backgroundColor: network.color }}
                    ></div>
                    <div className="text-xs text-slate-300 font-mono">{network.node}</div>
                  </div>
                  <div className="text-right">
                    <div 
                      className="text-xs font-mono font-bold"
                      style={{ color: network.color }}
                    >
                      {network.status}
                    </div>
                    <div className="text-xs text-slate-400">{network.latency}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}