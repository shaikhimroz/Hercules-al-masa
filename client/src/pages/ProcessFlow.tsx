import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import { mockFacilities } from "@/lib/mockData";

export default function ProcessFlow() {
  const [, params] = useRoute("/facility/:id/process");
  const facilityId = params?.id ? parseInt(params.id) : 1;
  const facility = mockFacilities.find(f => f.id === facilityId) || mockFacilities[0];
  const [animationFrame, setAnimationFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame(prev => (prev + 1) % 100);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const liveData = {
    pretreatment: { flow: 2847, pressure: 4.2, conductivity: 1456 },
    ro: { flow: 2234, pressure: 8.7, conductivity: 156 },
    storage: { level: 78, flow: 2156, pressure: 2.1 },
    distribution: { flow: 2089, pressure: 3.8, conductivity: 145 }
  };

  const pumpStatuses = [
    { id: "P001", name: "Feed Pump 1", status: "online", speed: 87, power: 45.2 },
    { id: "P002", name: "Feed Pump 2", status: "online", speed: 92, power: 52.1 },
    { id: "P003", name: "HP Pump 1", status: "online", speed: 95, power: 145.8 },
    { id: "P004", name: "HP Pump 2", status: "standby", speed: 0, power: 0 },
    { id: "P005", name: "Distribution", status: "online", speed: 78, power: 32.4 }
  ];

  const alerts = [
    { severity: "medium", message: "RO Recovery Rate Below Target", location: "RO System" },
    { severity: "low", message: "Filter Differential Pressure High", location: "Pretreatment" }
  ];

  return (
    <div className="h-screen overflow-hidden p-4">
      {/* Header */}
      <div className="cyberpunk-card rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl text-[hsl(180,100%,50%)] font-mono text-glow">
              Process Flow Diagram - {facility.name}
            </h1>
            <div className="text-sm text-gray-400 font-mono">
              Real-time Process Visualization | Last Updated: {new Date().toLocaleString()}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-[hsl(158,100%,50%)] rounded-full animate-glow-pulse" />
            <span className="text-sm font-mono text-[hsl(158,100%,50%)]">LIVE DATA</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 grid-rows-6 gap-4 h-5/6">
        {/* Animated PFD */}
        <div className="col-span-9 row-span-5 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            ANIMATED PROCESS FLOW DIAGRAM
          </div>
          <div className="relative h-full bg-gradient-to-br from-[hsl(240,25%,6%)] to-[hsl(240,36%,12%)] rounded-lg overflow-hidden">
            <svg viewBox="0 0 1000 500" className="w-full h-full">
              {/* Pretreatment Stage */}
              <g>
                <rect x="50" y="180" width="150" height="100" fill="rgba(0,255,255,0.2)" stroke="hsl(180,100%,50%)" strokeWidth="2"/>
                <text x="125" y="235" textAnchor="middle" fill="hsl(180,100%,50%)" fontSize="14" fontFamily="monospace">PRETREATMENT</text>
                
                {/* Live Tags */}
                <g transform="translate(125, 150)">
                  <rect x="-40" y="-15" width="80" height="30" fill="rgba(0,0,0,0.8)" stroke="hsl(180,100%,50%)" strokeWidth="1"/>
                  <text x="0" y="-5" textAnchor="middle" fill="hsl(180,100%,50%)" fontSize="10" fontFamily="monospace">
                    {liveData.pretreatment.flow} L/min
                  </text>
                  <text x="0" y="5" textAnchor="middle" fill="hsl(180,100%,50%)" fontSize="10" fontFamily="monospace">
                    {liveData.pretreatment.pressure} bar
                  </text>
                </g>
              </g>

              {/* RO System */}
              <g>
                <rect x="300" y="150" width="200" height="160" fill="rgba(0,255,136,0.2)" stroke="hsl(158,100%,50%)" strokeWidth="2"/>
                <text x="400" y="235" textAnchor="middle" fill="hsl(158,100%,50%)" fontSize="14" fontFamily="monospace">RO SYSTEM</text>
                
                {/* RO Modules */}
                <rect x="320" y="170" width="30" height="120" fill="rgba(0,255,136,0.4)" stroke="hsl(158,100%,50%)" strokeWidth="1"/>
                <rect x="360" y="170" width="30" height="120" fill="rgba(0,255,136,0.4)" stroke="hsl(158,100%,50%)" strokeWidth="1"/>
                <rect x="400" y="170" width="30" height="120" fill="rgba(0,255,136,0.4)" stroke="hsl(158,100%,50%)" strokeWidth="1"/>
                <rect x="440" y="170" width="30" height="120" fill="rgba(0,255,136,0.4)" stroke="hsl(158,100%,50%)" strokeWidth="1"/>
                
                {/* Live Tags */}
                <g transform="translate(400, 120)">
                  <rect x="-40" y="-15" width="80" height="30" fill="rgba(0,0,0,0.8)" stroke="hsl(158,100%,50%)" strokeWidth="1"/>
                  <text x="0" y="-5" textAnchor="middle" fill="hsl(158,100%,50%)" fontSize="10" fontFamily="monospace">
                    {liveData.ro.flow} L/min
                  </text>
                  <text x="0" y="5" textAnchor="middle" fill="hsl(158,100%,50%)" fontSize="10" fontFamily="monospace">
                    {liveData.ro.pressure} bar
                  </text>
                </g>
              </g>

              {/* Storage Tank */}
              <g>
                <circle cx="650" cy="230" r="80" fill="rgba(255,170,0,0.2)" stroke="hsl(45,100%,50%)" strokeWidth="2"/>
                <text x="650" y="235" textAnchor="middle" fill="hsl(45,100%,50%)" fontSize="14" fontFamily="monospace">STORAGE</text>
                
                {/* Tank Level Indicator */}
                <rect x="620" y="190" width="60" height="80" fill="none" stroke="hsl(45,100%,50%)" strokeWidth="1"/>
                <rect x="622" y={190 + (80 * (100 - 78) / 100)} width="56" height={80 * 78 / 100} fill="rgba(255,170,0,0.4)"/>
                
                {/* Live Tags */}
                <g transform="translate(650, 140)">
                  <rect x="-30" y="-15" width="60" height="30" fill="rgba(0,0,0,0.8)" stroke="hsl(45,100%,50%)" strokeWidth="1"/>
                  <text x="0" y="-5" textAnchor="middle" fill="hsl(45,100%,50%)" fontSize="10" fontFamily="monospace">
                    Level: 78%
                  </text>
                  <text x="0" y="5" textAnchor="middle" fill="hsl(45,100%,50%)" fontSize="10" fontFamily="monospace">
                    {liveData.storage.flow} L/min
                  </text>
                </g>
              </g>

              {/* Distribution */}
              <g>
                <rect x="800" y="180" width="120" height="100" fill="rgba(255,0,170,0.2)" stroke="hsl(320,100%,60%)" strokeWidth="2"/>
                <text x="860" y="235" textAnchor="middle" fill="hsl(320,100%,60%)" fontSize="14" fontFamily="monospace">DISTRIBUTION</text>
                
                {/* Live Tags */}
                <g transform="translate(860, 150)">
                  <rect x="-40" y="-15" width="80" height="30" fill="rgba(0,0,0,0.8)" stroke="hsl(320,100%,60%)" strokeWidth="1"/>
                  <text x="0" y="-5" textAnchor="middle" fill="hsl(320,100%,60%)" fontSize="10" fontFamily="monospace">
                    {liveData.distribution.flow} L/min
                  </text>
                  <text x="0" y="5" textAnchor="middle" fill="hsl(320,100%,60%)" fontSize="10" fontFamily="monospace">
                    {liveData.distribution.pressure} bar
                  </text>
                </g>
              </g>

              {/* Animated Flow Lines */}
              <defs>
                <marker id="flowArrow" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="hsl(180,100%,50%)"/>
                </marker>
                <pattern id="flowPattern" patternUnits="userSpaceOnUse" width="20" height="4">
                  <rect width="20" height="4" fill="none"/>
                  <circle cx={10 + (animationFrame % 20)} cy="2" r="1" fill="hsl(180,100%,50%)"/>
                </pattern>
              </defs>
              
              <line x1="200" y1="230" x2="300" y2="230" stroke="url(#flowPattern)" strokeWidth="4" markerEnd="url(#flowArrow)"/>
              <line x1="500" y1="230" x2="570" y2="230" stroke="url(#flowPattern)" strokeWidth="4" markerEnd="url(#flowArrow)"/>
              <line x1="730" y1="230" x2="800" y2="230" stroke="url(#flowPattern)" strokeWidth="4" markerEnd="url(#flowArrow)"/>

              {/* Pumps */}
              <g transform="translate(250, 180)">
                <circle cx="0" cy="25" r="15" fill="rgba(0,255,255,0.3)" stroke="hsl(180,100%,50%)" strokeWidth="2"/>
                <text x="0" y="29" textAnchor="middle" fill="hsl(180,100%,50%)" fontSize="8" fontFamily="monospace">P1</text>
                <animateTransform attributeName="transform" type="rotate" values="0 0 25;360 0 25" dur="2s" repeatCount="indefinite"/>
              </g>
              
              <g transform="translate(550, 180)">
                <circle cx="0" cy="25" r="15" fill="rgba(0,255,136,0.3)" stroke="hsl(158,100%,50%)" strokeWidth="2"/>
                <text x="0" y="29" textAnchor="middle" fill="hsl(158,100%,50%)" fontSize="8" fontFamily="monospace">P3</text>
                <animateTransform attributeName="transform" type="rotate" values="0 0 25;360 0 25" dur="1.5s" repeatCount="indefinite"/>
              </g>
            </svg>
          </div>
        </div>

        {/* Process Alerts */}
        <div className="col-span-3 row-span-2 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-3 font-mono text-glow">
            PROCESS ALERTS
          </div>
          <div className="space-y-2">
            {alerts.map((alert, index) => (
              <div key={index} className="holographic rounded p-2">
                <div className="flex items-center space-x-2 mb-1">
                  <div className={`w-2 h-2 rounded-full animate-glow-pulse ${
                    alert.severity === 'critical' ? 'bg-red-500' :
                    alert.severity === 'medium' ? 'bg-[hsl(45,100%,50%)]' : 'bg-[hsl(158,100%,50%)]'
                  }`} />
                  <span className="text-xs font-mono text-white">{alert.severity.toUpperCase()}</span>
                </div>
                <div className="text-xs font-mono text-gray-300 mb-1">{alert.message}</div>
                <div className="text-xs font-mono text-[hsl(180,100%,50%)]">{alert.location}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Pump Status */}
        <div className="col-span-3 row-span-3 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-3 font-mono text-glow">
            PUMP & MOTOR STATUS
          </div>
          <div className="space-y-2 overflow-y-auto">
            {pumpStatuses.map((pump) => (
              <div key={pump.id} className="holographic rounded p-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-white">{pump.name}</span>
                  <div className={`w-2 h-2 rounded-full ${
                    pump.status === 'online' ? 'bg-[hsl(158,100%,50%)] animate-glow-pulse' :
                    pump.status === 'standby' ? 'bg-[hsl(45,100%,50%)]' : 'bg-red-500'
                  }`} />
                </div>
                <div className="grid grid-cols-2 gap-1 text-xs font-mono">
                  <div>
                    <span className="text-gray-400">Speed:</span>
                    <span className="text-[hsl(180,100%,50%)]"> {pump.speed}%</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Power:</span>
                    <span className="text-[hsl(45,100%,50%)]"> {pump.power}kW</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Bottlenecks */}
        <div className="col-span-9 row-span-1 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-3 font-mono text-glow">
            PROCESS BOTTLENECKS & OPTIMIZATION
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg text-[hsl(158,100%,50%)] text-glow font-mono">92.3%</div>
              <div className="text-xs font-mono text-gray-400">Overall Efficiency</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-[hsl(45,100%,50%)] text-glow font-mono">78.5%</div>
              <div className="text-xs font-mono text-gray-400">RO Recovery</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-[hsl(180,100%,50%)] text-glow font-mono">2.1 kWh/m³</div>
              <div className="text-xs font-mono text-gray-400">Energy Intensity</div>
            </div>
            <div className="text-center">
              <div className="text-lg text-[hsl(320,100%,60%)] text-glow font-mono">156 mg/L</div>
              <div className="text-xs font-mono text-gray-400">Product TDS</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}