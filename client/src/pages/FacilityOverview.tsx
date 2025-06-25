import { useState } from "react";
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

export default function FacilityOverview() {
  const [, params] = useRoute("/facility/:id/overview");
  const [, setLocation] = useLocation();
  const facilityId = params?.id ? parseInt(params.id) : 1;
  const facility = mockFacilities.find(f => f.id === facilityId) || mockFacilities[0];

  const handleNavigation = (path: string) => {
    setLocation(path.replace('%id', facilityId.toString()));
  };

  const kpis = {
    dailyProduction: facility.dailyProduction,
    weeklyProduction: facility.dailyProduction * 7,
    energyConsumption: 2847, // kWh
    chemicalUsage: 156, // L
    downtime: 2.3, // hours
    efficiency: facility.efficiency,
    co2Equivalent: 1.2, // tons
  };

  const shiftData = [
    { shift: "Day (06:00-14:00)", operator: "John Smith", production: 952, alerts: 0 },
    { shift: "Evening (14:00-22:00)", operator: "Maria Garcia", production: 1108, alerts: 2 },
    { shift: "Night (22:00-06:00)", operator: "Ahmed Hassan", production: 787, alerts: 1 },
  ];

  return (
    <div className="h-screen overflow-hidden p-4">
      {/* Header */}
      <div className="cyberpunk-card rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-4 mb-2">
              <button 
                onClick={() => setLocation('/')}
                className="text-[hsl(180,100%,50%)] hover:text-glow transition-all font-mono text-sm"
              >
                ← BACK TO MAIN DASHBOARD
              </button>
            </div>
            <h1 className="text-xl text-[hsl(180,100%,50%)] font-mono text-glow">
              {facility.name}
            </h1>
            <div className="text-sm text-gray-400 font-mono">
              Location: {facility.location} | Last Updated: {new Date().toLocaleString()}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm text-gray-400 font-mono">Status</div>
              <div className={`text-lg font-bold font-mono text-glow ${
                facility.status === 'operational' ? 'text-[hsl(158,100%,50%)]' :
                facility.status === 'warning' ? 'text-[hsl(45,100%,50%)]' : 'text-red-500'
              }`}>
                {facility.status.toUpperCase()}
              </div>
            </div>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex space-x-2 mt-4 border-t border-[hsl(180,100%,50%)] border-opacity-20 pt-4">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.path)}
              className={`px-3 py-2 rounded text-xs font-mono transition-all ${
                item.id === 'overview' 
                  ? 'cyberpunk-card text-[hsl(180,100%,50%)] text-glow' 
                  : 'text-gray-400 hover:text-white hover:bg-black hover:bg-opacity-30'
              }`}
            >
              {item.label.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 grid-rows-6 gap-4 h-5/6">
        {/* Plant Layout */}
        <div className="col-span-8 row-span-4 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            PLANT LAYOUT & INTERACTIVE HOTSPOTS
          </div>
          <div className="relative h-full bg-gradient-to-br from-[hsl(240,25%,6%)] to-[hsl(240,36%,12%)] rounded-lg overflow-hidden">
            {/* Plant Layout SVG */}
            <svg viewBox="0 0 800 400" className="w-full h-full">
              {/* Pretreatment */}
              <rect x="50" y="150" width="120" height="80" fill="rgba(0,255,255,0.2)" stroke="hsl(180,100%,50%)" strokeWidth="2" className="cursor-pointer hover:fill-opacity-40"/>
              <text x="110" y="195" textAnchor="middle" fill="hsl(180,100%,50%)" fontSize="12" fontFamily="monospace">PRETREATMENT</text>
              
              {/* RO System */}
              <rect x="250" y="120" width="150" height="120" fill="rgba(0,255,136,0.2)" stroke="hsl(158,100%,50%)" strokeWidth="2" className="cursor-pointer hover:fill-opacity-40"/>
              <text x="325" y="185" textAnchor="middle" fill="hsl(158,100%,50%)" fontSize="12" fontFamily="monospace">RO SYSTEM</text>
              
              {/* Storage */}
              <circle cx="550" cy="180" r="60" fill="rgba(255,170,0,0.2)" stroke="hsl(45,100%,50%)" strokeWidth="2" className="cursor-pointer hover:fill-opacity-40"/>
              <text x="550" y="185" textAnchor="middle" fill="hsl(45,100%,50%)" fontSize="12" fontFamily="monospace">STORAGE</text>
              
              {/* Distribution */}
              <rect x="650" y="150" width="100" height="60" fill="rgba(255,0,170,0.2)" stroke="hsl(320,100%,60%)" strokeWidth="2" className="cursor-pointer hover:fill-opacity-40"/>
              <text x="700" y="185" textAnchor="middle" fill="hsl(320,100%,60%)" fontSize="12" fontFamily="monospace">DISTRIBUTION</text>
              
              {/* Flow Lines */}
              <line x1="170" y1="190" x2="250" y2="180" stroke="hsl(180,100%,50%)" strokeWidth="3" markerEnd="url(#arrowhead)"/>
              <line x1="400" y1="180" x2="490" y2="180" stroke="hsl(158,100%,50%)" strokeWidth="3" markerEnd="url(#arrowhead)"/>
              <line x1="610" y1="180" x2="650" y2="180" stroke="hsl(45,100%,50%)" strokeWidth="3" markerEnd="url(#arrowhead)"/>
              
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="currentColor"/>
                </marker>
              </defs>
            </svg>
            
            {/* Interactive Hotspots */}
            <div className="absolute top-4 right-4 space-y-2">
              <div className="cyberpunk-card p-2 rounded">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono">System Status</div>
                <div className="text-xs text-[hsl(158,100%,50%)] font-mono">All Systems Online</div>
              </div>
            </div>
          </div>
        </div>

        {/* Overall KPIs */}
        <div className="col-span-4 row-span-4 grid grid-rows-3 gap-4">
          {/* Production KPIs */}
          <div className="cyberpunk-card rounded-lg p-4">
            <div className="text-sm text-[hsl(180,100%,50%)] mb-3 font-mono text-glow">
              PRODUCTION METRICS
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Daily</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  {kpis.dailyProduction.toLocaleString()} m³
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Weekly</span>
                <span className="text-sm font-mono text-[hsl(180,100%,50%)] text-glow">
                  {kpis.weeklyProduction.toLocaleString()} m³
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Efficiency</span>
                <span className="text-sm font-mono text-[hsl(45,100%,50%)] text-glow">
                  {kpis.efficiency}%
                </span>
              </div>
            </div>
          </div>

          {/* Energy & Chemical */}
          <div className="cyberpunk-card rounded-lg p-4">
            <div className="text-sm text-[hsl(180,100%,50%)] mb-3 font-mono text-glow">
              CONSUMPTION
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Energy</span>
                <span className="text-sm font-mono text-[hsl(255,170,0)] text-glow">
                  {kpis.energyConsumption} kWh
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Chemicals</span>
                <span className="text-sm font-mono text-[hsl(270,100%,50%)] text-glow">
                  {kpis.chemicalUsage} L
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">CO₂ Equiv.</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  {kpis.co2Equivalent} tons
                </span>
              </div>
            </div>
          </div>

          {/* Downtime & Alarms */}
          <div className="cyberpunk-card rounded-lg p-4">
            <div className="text-sm text-[hsl(180,100%,50%)] mb-3 font-mono text-glow">
              OPERATIONAL STATUS
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Downtime</span>
                <span className="text-sm font-mono text-[hsl(45,100%,50%)] text-glow">
                  {kpis.downtime} hrs
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Active Alarms</span>
                <span className="text-sm font-mono text-red-500 text-glow">
                  3
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Uptime</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  98.7%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Shift Summary */}
        <div className="col-span-12 row-span-2 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            SHIFT SUMMARY
          </div>
          <div className="grid grid-cols-3 gap-4">
            {shiftData.map((shift, index) => (
              <div key={index} className="holographic rounded-lg p-3">
                <div className="text-sm text-[hsl(180,100%,50%)] font-mono text-glow mb-2">
                  {shift.shift}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-xs font-mono text-gray-300">Operator</span>
                    <span className="text-xs font-mono text-white">{shift.operator}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs font-mono text-gray-300">Production</span>
                    <span className="text-xs font-mono text-[hsl(158,100%,50%)]">{shift.production} m³</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs font-mono text-gray-300">Alerts</span>
                    <span className={`text-xs font-mono ${shift.alerts > 0 ? 'text-[hsl(45,100%,50%)]' : 'text-[hsl(158,100%,50%)]'}`}>
                      {shift.alerts}
                    </span>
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