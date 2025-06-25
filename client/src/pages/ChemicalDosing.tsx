import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import { mockFacilities } from "@/lib/mockData";

export default function ChemicalDosing() {
  const [, params] = useRoute("/facility/:id/chemical");
  const facilityId = params?.id ? parseInt(params.id) : 1;
  const facility = mockFacilities.find(f => f.id === facilityId) || mockFacilities[0];
  const [animationFrame, setAnimationFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame(prev => (prev + 1) % 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const chemicals = [
    {
      name: "Chlorine",
      currentRate: 12.5,
      targetRate: 12.0,
      tankLevel: 78,
      tankCapacity: 1000,
      usagePerM3: 0.85,
      forecast: 950,
      actual: 1020,
      refillAlert: false,
      unit: "mg/L"
    },
    {
      name: "Coagulant (Alum)",
      currentRate: 25.4,
      targetRate: 24.0,
      tankLevel: 42,
      tankCapacity: 2000,
      usagePerM3: 2.1,
      forecast: 1800,
      actual: 1965,
      refillAlert: true,
      unit: "mg/L"
    },
    {
      name: "pH Adjuster",
      currentRate: 8.7,
      targetRate: 9.0,
      tankLevel: 89,
      tankCapacity: 500,
      usagePerM3: 0.65,
      forecast: 420,
      actual: 387,
      refillAlert: false,
      unit: "mg/L"
    },
    {
      name: "Anti-scalant",
      currentRate: 3.2,
      targetRate: 3.0,
      tankLevel: 67,
      tankCapacity: 300,
      usagePerM3: 0.15,
      forecast: 180,
      actual: 195,
      refillAlert: false,
      unit: "mg/L"
    }
  ];

  const dosingSystemStatus = [
    { pump: "Chlorine Pump A", status: "online", flow: 12.5, pressure: 3.2, runtime: 18.5 },
    { pump: "Chlorine Pump B", status: "standby", flow: 0, pressure: 0, runtime: 0 },
    { pump: "Coagulant Pump", status: "online", flow: 25.4, pressure: 4.1, runtime: 22.1 },
    { pump: "pH Pump", status: "online", flow: 8.7, pressure: 2.8, runtime: 16.3 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "hsl(158, 100%, 50%)";
      case "standby": return "hsl(45, 100%, 50%)";
      case "offline": return "hsl(0, 84%, 60%)";
      default: return "hsl(180, 100%, 50%)";
    }
  };

  const getLevelColor = (level: number) => {
    if (level < 20) return "hsl(0, 84%, 60%)";
    if (level < 40) return "hsl(45, 100%, 50%)";
    return "hsl(158, 100%, 50%)";
  };

  return (
    <div className="h-screen overflow-hidden p-4">
      {/* Header */}
      <div className="cyberpunk-card rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl text-[hsl(180,100%,50%)] font-mono text-glow">
              Chemical Dosing Monitoring - {facility.name}
            </h1>
            <div className="text-sm text-gray-400 font-mono">
              Real-time Dosing Control | Chemical Inventory Management
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-sm text-gray-400 font-mono">Refill Alerts</div>
              <div className="text-lg text-[hsl(45,100%,50%)] font-mono text-glow">
                {chemicals.filter(c => c.refillAlert).length}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 grid-rows-6 gap-4 h-5/6">
        {/* Real-time Dosing Rates */}
        <div className="col-span-8 row-span-4 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            REAL-TIME DOSING RATES & TANK LEVELS
          </div>
          <div className="grid grid-cols-2 gap-4 h-full">
            {chemicals.map((chemical, index) => (
              <div key={chemical.name} className="holographic rounded-lg p-4 relative">
                {/* Refill Alert */}
                {chemical.refillAlert && (
                  <div className="absolute top-2 right-2">
                    <div className="w-3 h-3 bg-[hsl(45,100%,50%)] rounded-full animate-glow-pulse" />
                  </div>
                )}
                
                <div className="text-center mb-4">
                  <div className="text-sm text-[hsl(180,100%,50%)] font-mono text-glow mb-2">
                    {chemical.name.toUpperCase()}
                  </div>
                  
                  {/* Dosing Rate */}
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div>
                      <div className="text-xs text-gray-400 font-mono">Current</div>
                      <div className="text-lg text-white font-mono text-glow">
                        {chemical.currentRate}
                      </div>
                      <div className="text-xs text-gray-400 font-mono">{chemical.unit}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-mono">Target</div>
                      <div className="text-lg text-[hsl(158,100%,50%)] font-mono text-glow">
                        {chemical.targetRate}
                      </div>
                      <div className="text-xs text-gray-400 font-mono">{chemical.unit}</div>
                    </div>
                  </div>
                  
                  {/* Tank Level Visualization */}
                  <div className="relative mx-auto w-16 h-20 border-2 border-[hsl(180,100%,50%)] rounded-b-lg overflow-hidden">
                    <div 
                      className="absolute bottom-0 left-0 right-0 transition-all duration-1000 animate-glow-pulse"
                      style={{ 
                        height: `${chemical.tankLevel}%`,
                        backgroundColor: getLevelColor(chemical.tankLevel),
                        boxShadow: `0 0 10px ${getLevelColor(chemical.tankLevel)}`,
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-white font-bold">
                      {chemical.tankLevel}%
                    </div>
                  </div>
                  
                  {/* Tank Info */}
                  <div className="mt-2 text-xs font-mono">
                    <div className="text-gray-400">
                      {Math.round(chemical.tankCapacity * chemical.tankLevel / 100)}L / {chemical.tankCapacity}L
                    </div>
                    <div className="text-[hsl(180,100%,50%)]">
                      Usage: {chemical.usagePerM3} {chemical.unit}/m³
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dosing System Status */}
        <div className="col-span-4 row-span-4 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            DOSING PUMP STATUS
          </div>
          <div className="space-y-3 overflow-y-auto">
            {dosingSystemStatus.map((pump, index) => (
              <div key={pump.pump} className="holographic rounded p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-xs text-[hsl(180,100%,50%)] font-mono">
                    {pump.pump}
                  </div>
                  <div 
                    className="w-2 h-2 rounded-full animate-glow-pulse"
                    style={{ backgroundColor: getStatusColor(pump.status) }}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-gray-400">Flow:</span>
                    <span className="text-white"> {pump.flow} L/h</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Pressure:</span>
                    <span className="text-[hsl(45,100%,50%)]"> {pump.pressure} bar</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Runtime:</span>
                    <span className="text-[hsl(158,100%,50%)]"> {pump.runtime}h</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Status:</span>
                    <span style={{ color: getStatusColor(pump.status) }}> {pump.status.toUpperCase()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Forecast vs Actual Usage */}
        <div className="col-span-8 row-span-2 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            FORECAST vs ACTUAL USAGE (MONTHLY)
          </div>
          <div className="grid grid-cols-4 gap-4">
            {chemicals.map((chemical) => (
              <div key={chemical.name} className="holographic rounded p-3">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-2 text-center">
                  {chemical.name.toUpperCase()}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs font-mono text-gray-300">Forecast</span>
                    <span className="text-xs font-mono text-[hsl(158,100%,50%)]">{chemical.forecast}L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs font-mono text-gray-300">Actual</span>
                    <span className="text-xs font-mono text-white">{chemical.actual}L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs font-mono text-gray-300">Variance</span>
                    <span className={`text-xs font-mono ${
                      chemical.actual > chemical.forecast ? 'text-[hsl(45,100%,50%)]' : 'text-[hsl(158,100%,50%)]'
                    }`}>
                      {chemical.actual > chemical.forecast ? '+' : ''}
                      {((chemical.actual - chemical.forecast) / chemical.forecast * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
                {/* Usage Bar */}
                <div className="w-full h-2 bg-gray-700 rounded mt-2 overflow-hidden">
                  <div 
                    className="h-full rounded animate-glow-pulse"
                    style={{ 
                      width: `${Math.min((chemical.actual / chemical.forecast) * 100, 100)}%`,
                      backgroundColor: chemical.actual > chemical.forecast ? "hsl(45, 100%, 50%)" : "hsl(158, 100%, 50%)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Refill Alerts & Schedule */}
        <div className="col-span-4 row-span-2 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            REFILL ALERTS & SCHEDULE
          </div>
          <div className="space-y-2">
            {chemicals
              .filter(c => c.refillAlert || c.tankLevel < 50)
              .map((chemical) => (
              <div key={chemical.name} className="holographic rounded p-2">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-white font-mono">{chemical.name}</div>
                    <div className="text-xs text-gray-400 font-mono">
                      Level: {chemical.tankLevel}% ({Math.round(chemical.tankCapacity * chemical.tankLevel / 100)}L)
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-xs font-mono font-bold ${
                      chemical.refillAlert ? 'text-[hsl(45,100%,50%)]' : 'text-[hsl(158,100%,50%)]'
                    }`}>
                      {chemical.refillAlert ? 'REFILL NEEDED' : 'MONITOR'}
                    </div>
                    <div className="text-xs text-gray-400 font-mono">
                      Est. {Math.round((chemical.tankLevel / 100 * chemical.tankCapacity) / (chemical.usagePerM3 * facility.dailyProduction))} days
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}