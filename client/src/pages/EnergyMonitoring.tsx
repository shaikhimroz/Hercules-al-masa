import { useState, useEffect } from "react";
import { useRoute, useLocation } from "wouter";
import { mockFacilities } from "@/lib/mockData";

const navigationItems = [
  { id: "overview", label: "Overview", path: "/facility/%id/overview" },
  { id: "process", label: "Process Flow", path: "/facility/%id/process" },
  { id: "quality", label: "Water Quality", path: "/facility/%id/quality" },
  { id: "energy", label: "Energy", path: "/facility/%id/energy" },
  { id: "maintenance", label: "Maintenance", path: "/facility/%id/maintenance" },
  { id: "chemical", label: "Chemical", path: "/facility/%id/chemical" },
];

export default function EnergyMonitoring() {
  const [, params] = useRoute("/facility/:id/energy");
  const [, setLocation] = useLocation();
  const [selectedPeriod, setSelectedPeriod] = useState<'hour' | 'day' | 'week' | 'month'>('day');
  const [energyMode, setEnergyMode] = useState<'consumption' | 'efficiency' | 'cost'>('consumption');
  
  const facilityId = params?.id ? parseInt(params.id) : 1;
  const facility = mockFacilities.find(f => f.id === facilityId) || mockFacilities[0];

  const handleNavigation = (path: string) => {
    setLocation(path.replace('%id', facilityId.toString()));
  };

  // Real-time energy data
  const energyConsumers = [
    { id: 'main-pumps', name: 'Main Water Pumps', power: 185.5, percentage: 32.1, status: 'optimal', efficiency: 94.2 },
    { id: 'aeration', name: 'Aeration System', power: 142.8, percentage: 24.7, status: 'optimal', efficiency: 91.8 },
    { id: 'treatment', name: 'Treatment Equipment', power: 98.2, percentage: 17.0, status: 'good', efficiency: 88.5 },
    { id: 'lighting', name: 'Facility Lighting', power: 45.6, percentage: 7.9, status: 'optimal', efficiency: 96.1 },
    { id: 'hvac', name: 'HVAC Systems', power: 67.3, percentage: 11.6, status: 'good', efficiency: 85.7 },
    { id: 'controls', name: 'Control Systems', power: 23.1, percentage: 4.0, status: 'optimal', efficiency: 92.3 },
    { id: 'other', name: 'Other Equipment', power: 15.5, percentage: 2.7, status: 'optimal', efficiency: 89.9 }
  ];

  const totalPower = energyConsumers.reduce((sum, consumer) => sum + consumer.power, 0);

  const energyMetrics = {
    currentDemand: totalPower,
    peakDemand: 612.8,
    avgEfficiency: 91.2,
    powerFactor: 0.95,
    kwhPerM3: 0.42,
    costPerM3: 0.156,
    dailyCost: 2847.50,
    monthlyCost: 85425.00,
    co2Emissions: 1.24,
    renewablePercent: 15.8
  };

  const generatorStatus = [
    { id: 'gen-1', name: 'Emergency Generator #1', status: 'standby', fuel: 85.2, runtime: 0, lastTest: '2025-06-20' },
    { id: 'gen-2', name: 'Emergency Generator #2', status: 'standby', fuel: 92.1, runtime: 0, lastTest: '2025-06-18' },
    { id: 'solar', name: 'Solar Panel Array', status: 'active', generation: 45.8, efficiency: 18.2, weather: 'optimal' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return '#00ff88';
      case 'good': return '#00ccff';
      case 'warning': return '#ffaa00';
      case 'critical': return '#ff4444';
      case 'active': return '#00ff88';
      case 'standby': return '#8800ff';
      case 'offline': return '#ff4444';
      default: return '#ffffff';
    }
  };

  const costOptimizations = [
    { action: 'Off-peak pumping schedule', savings: 285.50, status: 'implemented' },
    { action: 'LED lighting upgrade', savings: 142.25, status: 'pending' },
    { action: 'Variable frequency drives', savings: 465.80, status: 'planning' },
    { action: 'Solar expansion', savings: 892.40, status: 'evaluation' }
  ];

  return (
    <div className="h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative">
      {/* Energy-themed Background */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,rgba(255,170,0,0.2)_0%,transparent_50%)]"></div>
        <div className="absolute center right-0 w-full h-full bg-[radial-gradient(circle_at_80%_50%,rgba(255,255,0,0.15)_0%,transparent_50%)]"></div>
        <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_80%,rgba(255,140,0,0.15)_0%,transparent_50%)]"></div>
        
        {/* Electric Grid Pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(255,170,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,170,0,0.1) 1px, transparent 1px),
            radial-gradient(circle at 25% 25%, rgba(255,255,0,0.1) 3px, transparent 3px),
            radial-gradient(circle at 75% 75%, rgba(255,140,0,0.1) 2px, transparent 2px)
          `,
          backgroundSize: '50px 50px, 50px 50px, 100px 100px, 150px 150px'
        }}></div>
        
        {/* Energy Flow Particles */}
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-60 animate-float"
            style={{
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              backgroundColor: ['#ffaa00', '#ffff00', '#ff8c00', '#ffd700'][Math.floor(Math.random() * 4)],
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `energy-flow ${6 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 h-full p-4">
        {/* Enhanced Energy Header */}
        <div className="flex items-center justify-between w-full bg-gradient-to-r from-slate-900/90 via-slate-800/70 to-slate-900/90 backdrop-blur-md rounded-lg px-6 py-4 border border-cyan-500/20 shadow-lg shadow-cyan-500/10 mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full shadow-lg shadow-amber-400/50 animate-pulse"></div>
            <div className="h-8 w-px bg-gradient-to-b from-transparent via-amber-400/40 to-transparent"></div>
            <div>
              <h1 className="text-lg text-slate-100 font-bold tracking-wider uppercase" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '0.1em' }}>
                {facility.name} - Energy Monitoring
              </h1>
              <div className="text-xs text-amber-400 font-mono">Power Analysis | Efficiency Optimization | Cost Management</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-6 text-xs font-mono">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
              <span className="text-amber-400">GRID CONNECTED</span>
            </div>
            <div className="text-slate-400">|</div>
            <div className="text-slate-300">{energyMetrics.kwhPerM3} kWh/m³</div>
            <div className="text-slate-400">|</div>
            <div className="px-3 py-1 bg-green-500/15 rounded-md text-green-300 border border-green-500/30 font-semibold">
              OPTIMAL EFFICIENCY
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 mb-4">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.path)}
              className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 ${
                item.id === 'energy' 
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 shadow-lg shadow-amber-500/20' 
                  : 'bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:bg-amber-500/10 hover:text-amber-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Control Panel */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex space-x-2">
            {[
              { key: 'consumption', label: 'Power Consumption' },
              { key: 'efficiency', label: 'Energy Efficiency' },
              { key: 'cost', label: 'Cost Analysis' }
            ].map((mode) => (
              <button
                key={mode.key}
                onClick={() => setEnergyMode(mode.key as any)}
                className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 ${
                  energyMode === mode.key
                    ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 shadow-lg shadow-yellow-500/20' 
                    : 'bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:bg-yellow-500/10 hover:text-yellow-300'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="flex space-x-2">
            {['hour', 'day', 'week', 'month'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period as any)}
                className={`px-3 py-1 rounded font-mono text-xs transition-all duration-300 ${
                  selectedPeriod === period
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                    : 'bg-slate-800/50 text-slate-400 border border-slate-600/30 hover:bg-cyan-500/10'
                }`}
              >
                {period.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Main Energy Dashboard */}
        <div className="grid grid-cols-12 grid-rows-6 gap-4 h-[calc(100vh-220px)]">
          
          {/* Real-time Power Breakdown */}
          <div className="col-span-8 row-span-4 bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-md rounded-xl border border-amber-500/20 shadow-lg shadow-amber-500/10 p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                <h3 className="text-amber-400 font-mono text-sm font-semibold">REAL-TIME POWER BREAKDOWN</h3>
              </div>
              <div className="text-xs text-slate-400 font-mono">Total: {totalPower.toFixed(1)} kW</div>
            </div>

            <div className="grid grid-cols-1 gap-4 h-full">
              {/* 3D Power Distribution Visualization */}
              <div className="relative h-2/3">
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* Central Power Hub */}
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-amber-500/30 to-yellow-500/30 backdrop-blur-sm border-2 border-amber-400/50 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-mono font-bold text-amber-400" style={{ textShadow: '0 0 15px #ffaa0060' }}>
                          {totalPower.toFixed(0)}
                        </div>
                        <div className="text-xs text-slate-400 font-mono">kW TOTAL</div>
                      </div>
                    </div>
                    
                    {/* Power Distribution Lines */}
                    {energyConsumers.map((consumer, index) => {
                      const angle = (index * 360) / energyConsumers.length;
                      const x = Math.cos((angle * Math.PI) / 180) * 120;
                      const y = Math.sin((angle * Math.PI) / 180) * 120;
                      
                      return (
                        <div key={consumer.id}>
                          {/* Connection Line */}
                          <div
                            className="absolute w-0.5 bg-gradient-to-r from-amber-400/60 to-transparent origin-center"
                            style={{
                              height: '120px',
                              top: '50%',
                              left: '50%',
                              transform: `translate(-50%, -50%) rotate(${angle}deg)`,
                              animation: `power-pulse 2s infinite ${index * 0.3}s`
                            }}
                          />
                          
                          {/* Consumer Node */}
                          <div
                            className="absolute w-16 h-16 rounded-lg bg-gradient-to-br from-slate-800/90 to-slate-700/90 backdrop-blur-sm border border-amber-500/30 flex flex-col items-center justify-center cursor-pointer hover:scale-110 transition-all duration-300"
                            style={{
                              top: `calc(50% + ${y}px - 32px)`,
                              left: `calc(50% + ${x}px - 32px)`,
                              boxShadow: `0 0 15px ${getStatusColor(consumer.status)}30`
                            }}
                          >
                            <div 
                              className="text-sm font-mono font-bold mb-1"
                              style={{ 
                                color: getStatusColor(consumer.status),
                                textShadow: `0 0 8px ${getStatusColor(consumer.status)}50`
                              }}
                            >
                              {consumer.power.toFixed(0)}
                            </div>
                            <div className="text-xs text-slate-400 font-mono text-center leading-tight">
                              {consumer.name.split(' ')[0]}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Power Consumption Table */}
              <div className="h-1/3 bg-slate-800/50 rounded-lg p-3 border border-slate-600/30">
                <div className="grid grid-cols-7 gap-2">
                  {energyConsumers.map((consumer) => (
                    <div key={consumer.id} className="text-center">
                      <div className="text-xs text-slate-400 font-mono mb-1">{consumer.name.split(' ')[0]}</div>
                      <div 
                        className="text-sm font-mono font-bold mb-1"
                        style={{ 
                          color: getStatusColor(consumer.status),
                          textShadow: `0 0 6px ${getStatusColor(consumer.status)}40`
                        }}
                      >
                        {consumer.power.toFixed(1)} kW
                      </div>
                      <div className="text-xs text-slate-500 font-mono">{consumer.percentage.toFixed(1)}%</div>
                      <div className="w-full bg-slate-700 rounded-full h-1 mt-1">
                        <div 
                          className="h-1 rounded-full transition-all duration-1000"
                          style={{
                            width: `${consumer.percentage}%`,
                            backgroundColor: getStatusColor(consumer.status),
                            boxShadow: `0 0 6px ${getStatusColor(consumer.status)}40`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Energy Metrics Panel */}
          <div className="col-span-4 row-span-4 space-y-4">
            {/* Key Metrics */}
            <div className="bg-gradient-to-br from-green-900/40 to-green-800/40 backdrop-blur-md rounded-xl border border-green-500/30 p-4 shadow-lg shadow-green-500/10">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <h3 className="text-green-400 font-mono text-sm font-semibold">EFFICIENCY METRICS</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Energy Efficiency</span>
                  <span className="text-lg font-mono text-green-400 font-bold">{energyMetrics.avgEfficiency}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">kWh per m³</span>
                  <span className="text-sm font-mono text-cyan-400">{energyMetrics.kwhPerM3}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Power Factor</span>
                  <span className="text-sm font-mono text-green-400">{energyMetrics.powerFactor}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Peak Demand</span>
                  <span className="text-sm font-mono text-amber-400">{energyMetrics.peakDemand} kW</span>
                </div>
              </div>
            </div>

            {/* Cost Analysis */}
            <div className="bg-gradient-to-br from-amber-900/40 to-amber-800/40 backdrop-blur-md rounded-xl border border-amber-500/30 p-4 shadow-lg shadow-amber-500/10">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
                <h3 className="text-amber-400 font-mono text-sm font-semibold">COST ANALYSIS</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Daily Cost</span>
                  <span className="text-lg font-mono text-amber-400 font-bold">${energyMetrics.dailyCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Cost per m³</span>
                  <span className="text-sm font-mono text-slate-300">${energyMetrics.costPerM3}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Monthly Est.</span>
                  <span className="text-sm font-mono text-amber-400">${energyMetrics.monthlyCost.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">CO₂ Emissions</span>
                  <span className="text-sm font-mono text-orange-400">{energyMetrics.co2Emissions} t/day</span>
                </div>
              </div>
            </div>
          </div>

          {/* Generator Status & Optimization */}
          <div className="col-span-12 row-span-2 bg-gradient-to-r from-slate-900/90 to-slate-800/90 backdrop-blur-md rounded-xl border border-purple-500/20 shadow-lg shadow-purple-500/10 p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <h3 className="text-purple-400 font-mono text-sm font-semibold">POWER SOURCES & OPTIMIZATION</h3>
              </div>
              <div className="text-xs text-slate-400 font-mono">Renewable: {energyMetrics.renewablePercent}%</div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {/* Generator Status */}
              <div>
                <div className="text-xs text-slate-400 font-mono mb-3">BACKUP POWER STATUS</div>
                <div className="space-y-3">
                  {generatorStatus.map((gen) => (
                    <div key={gen.id} className="bg-slate-800/50 rounded-lg p-3 border border-slate-600/30">
                      <div className="flex justify-between items-center mb-2">
                        <div className="text-xs text-slate-300 font-mono">{gen.name}</div>
                        <div 
                          className="px-2 py-1 rounded text-xs font-mono font-semibold"
                          style={{ 
                            backgroundColor: `${getStatusColor(gen.status)}20`,
                            color: getStatusColor(gen.status),
                            border: `1px solid ${getStatusColor(gen.status)}40`
                          }}
                        >
                          {gen.status.toUpperCase()}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                        {gen.fuel !== undefined && (
                          <div>
                            <div className="text-slate-400">Fuel</div>
                            <div className="text-cyan-400">{gen.fuel}%</div>
                          </div>
                        )}
                        {gen.generation !== undefined && (
                          <div>
                            <div className="text-slate-400">Output</div>
                            <div className="text-green-400">{gen.generation} kW</div>
                          </div>
                        )}
                        {gen.efficiency !== undefined && (
                          <div>
                            <div className="text-slate-400">Efficiency</div>
                            <div className="text-amber-400">{gen.efficiency}%</div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cost Optimization */}
              <div>
                <div className="text-xs text-slate-400 font-mono mb-3">COST OPTIMIZATION OPPORTUNITIES</div>
                <div className="space-y-3">
                  {costOptimizations.map((opt, index) => (
                    <div key={index} className="bg-slate-800/50 rounded-lg p-3 border border-slate-600/30">
                      <div className="flex justify-between items-center mb-2">
                        <div className="text-xs text-slate-300 font-mono">{opt.action}</div>
                        <div className="text-xs text-green-400 font-mono font-semibold">${opt.savings}/month</div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div 
                          className="px-2 py-1 rounded text-xs font-mono font-semibold"
                          style={{ 
                            backgroundColor: opt.status === 'implemented' ? '#00ff8820' :
                                           opt.status === 'pending' ? '#ffaa0020' :
                                           opt.status === 'planning' ? '#00ccff20' : '#8800ff20',
                            color: opt.status === 'implemented' ? '#00ff88' :
                                   opt.status === 'pending' ? '#ffaa00' :
                                   opt.status === 'planning' ? '#00ccff' : '#8800ff',
                            border: `1px solid ${opt.status === 'implemented' ? '#00ff8840' :
                                                 opt.status === 'pending' ? '#ffaa0040' :
                                                 opt.status === 'planning' ? '#00ccff40' : '#8800ff40'}`
                          }}
                        >
                          {opt.status.toUpperCase()}
                        </div>
                        <div className="text-xs text-slate-400 font-mono">ROI: 6-12 months</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Energy-themed Ambient Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/8 rounded-full opacity-40 blur-3xl animate-float" />
        <div className="absolute center right-0 w-80 h-80 bg-yellow-500/8 rounded-full opacity-40 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-orange-500/8 rounded-full opacity-40 blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>
    </div>
  );
}