import { useState } from "react";
import { useLocation } from "wouter";
import { FacilityCard } from "@/components/FacilityCard";
import { HolographicMap } from "@/components/HolographicMap";
import { Advanced3DGauges } from "@/components/Advanced3DGauges";
import { FuturisticDataStreams } from "@/components/FuturisticDataStreams";
import { AdvancedAnalyticsPanels } from "@/components/AdvancedAnalyticsPanels";
import { mockFacilities, aggregateMetrics } from "@/lib/mockData";
import { Facility } from "@shared/schema";

export default function Dashboard() {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);
  const [, setLocation] = useLocation();

  const handleFacilityClick = (facility: Facility) => {
    setSelectedFacility(facility);
    setLocation(`/facility/${facility.id}/overview`);
  };

  return (
    <div className="h-screen overflow-hidden relative">
      {/* Enhanced Background with Matrix Effect */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 cyber-grid opacity-20" />
        
        {/* Matrix Rain Effect */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px bg-gradient-to-b from-transparent via-[hsl(120,100%,70%)] to-transparent opacity-30"
              style={{
                left: `${i * 5}%`,
                height: '100px',
                animation: `matrix-rain ${3 + Math.random() * 4}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[hsl(180,100%,50%)] rounded-full opacity-40 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Layout Container - Flexbox Layout */}
      <div className="h-screen p-2 flex flex-col gap-2 relative z-10">
        
        {/* Header Control Panel */}
        <div className="flex-shrink-0 h-16 holographic rounded-lg p-3 flex items-center justify-between relative overflow-hidden">
          {/* Scanning Line Effect */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-[hsl(180,100%,50%)] to-transparent animate-data-flow" />
            <div className="data-particle" style={{ top: '50%', animationDelay: '0s' }} />
            <div className="data-particle" style={{ top: '30%', animationDelay: '1s' }} />
            <div className="data-particle" style={{ top: '70%', animationDelay: '2s' }} />
          </div>
          
          <div className="flex items-center space-x-6 z-10">
            <div className="text-xl font-bold hologram-text font-mono">
              ⚡ HERCULES - WATER MANAGEMENT SYSTEM
            </div>
            <div className="text-sm text-[hsl(158,100%,50%)] font-mono">
              {new Date().toLocaleString()} | SECTOR 7-G
            </div>
          </div>
          
          <div className="flex items-center space-x-4 z-10">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-[hsl(158,100%,50%)] rounded-full animate-glow-pulse" />
              <span className="text-sm font-mono text-matrix">NEURAL LINK ACTIVE</span>
            </div>
            <div className="cyberpunk-card px-2 py-1 rounded">
              <span className="text-xs text-[hsl(45,100%,50%)] font-mono">QUANTUM SECURE</span>
            </div>
          </div>
        </div>

        {/* KPI Overview Row - Perfectly Aligned */}
        <div className="h-16 flex-shrink-0 grid grid-cols-6 gap-2 items-stretch">
          <div className="cyberpunk-card rounded-lg px-2 py-1 text-center flex flex-col justify-center items-center border border-[hsl(180,100%,50%,0.3)] hover:border-[hsl(180,100%,50%,0.6)] transition-all duration-300 hover:shadow-lg hover:shadow-[hsl(180,100%,50%,0.2)]">
            <div className="text-xs text-[hsl(180,100%,50%)] font-mono tracking-wider leading-none">TOTAL OUTPUT</div>
            <div className="text-xl text-white font-mono text-glow font-bold leading-none my-1">{(aggregateMetrics.totalProduction / 1000).toFixed(1)}K</div>
            <div className="text-xs text-gray-400 font-mono leading-none">m³/day</div>
          </div>
          <div className="cyberpunk-card rounded-lg px-2 py-1 text-center flex flex-col justify-center items-center border border-[hsl(158,100%,50%,0.3)] hover:border-[hsl(158,100%,50%,0.6)] transition-all duration-300 hover:shadow-lg hover:shadow-[hsl(158,100%,50%,0.2)]">
            <div className="text-xs text-[hsl(180,100%,50%)] font-mono tracking-wider leading-none">AVG EFFICIENCY</div>
            <div className="text-xl text-[hsl(158,100%,50%)] font-mono text-glow font-bold leading-none my-1">{aggregateMetrics.averageEfficiency}%</div>
            <div className="text-xs text-gray-400 font-mono leading-none">Target: 95%</div>
          </div>
          <div className="cyberpunk-card rounded-lg px-2 py-1 text-center flex flex-col justify-center items-center border border-[hsl(45,100%,50%,0.3)] hover:border-[hsl(45,100%,50%,0.6)] transition-all duration-300 hover:shadow-lg hover:shadow-[hsl(45,100%,50%,0.2)]">
            <div className="text-xs text-[hsl(180,100%,50%)] font-mono tracking-wider leading-none">ENERGY USAGE</div>
            <div className="text-xl text-[hsl(45,100%,50%)] font-mono text-glow font-bold leading-none my-1">2.4</div>
            <div className="text-xs text-gray-400 font-mono leading-none">kWh/m³</div>
          </div>
          <div className="cyberpunk-card rounded-lg px-2 py-1 text-center flex flex-col justify-center items-center border border-[hsl(158,100%,50%,0.3)] hover:border-[hsl(158,100%,50%,0.6)] transition-all duration-300 hover:shadow-lg hover:shadow-[hsl(158,100%,50%,0.2)]">
            <div className="text-xs text-[hsl(180,100%,50%)] font-mono tracking-wider leading-none">FACILITIES</div>
            <div className="text-xl text-[hsl(158,100%,50%)] font-mono text-glow font-bold leading-none my-1">{aggregateMetrics.operationalCount}</div>
            <div className="text-xs text-gray-400 font-mono leading-none">Online</div>
          </div>
          <div className="cyberpunk-card rounded-lg px-2 py-1 text-center flex flex-col justify-center items-center border border-[hsl(45,100%,50%,0.3)] hover:border-[hsl(45,100%,50%,0.6)] transition-all duration-300 hover:shadow-lg hover:shadow-[hsl(45,100%,50%,0.2)]">
            <div className="text-xs text-[hsl(180,100%,50%)] font-mono tracking-wider leading-none">ALERTS</div>
            <div className="text-xl text-[hsl(45,100%,50%)] font-mono text-glow font-bold leading-none my-1">{aggregateMetrics.warningCount}</div>
            <div className="text-xs text-gray-400 font-mono leading-none">Active</div>
          </div>
          <div className="cyberpunk-card rounded-lg px-2 py-1 text-center flex flex-col justify-center items-center border border-[hsl(158,100%,50%,0.3)] hover:border-[hsl(158,100%,50%,0.6)] transition-all duration-300 hover:shadow-lg hover:shadow-[hsl(158,100%,50%,0.2)]">
            <div className="text-xs text-[hsl(180,100%,50%)] font-mono tracking-wider leading-none">QUALITY SCORE</div>
            <div className="text-xl text-[hsl(158,100%,50%)] font-mono text-glow font-bold leading-none my-1">97.3</div>
            <div className="text-xs text-gray-400 font-mono leading-none">Excellent</div>
          </div>
        </div>

        {/* Main Content Area - Optimized Height */}
        <div className="flex-1 flex gap-2 min-h-0">
          {/* Left Sidebar - Facility List */}
          <div className="w-64 flex flex-col">
            <div className="text-xs text-[hsl(180,100%,50%)] font-mono text-glow mb-2">
              FACILITY NETWORK STATUS
            </div>
            <div className="flex-1 space-y-1 overflow-y-auto pr-2">
              {mockFacilities.map((facility) => (
                <FacilityCard
                  key={facility.id}
                  facility={facility}
                  onClick={() => handleFacilityClick(facility)}
                />
              ))}
            </div>
          </div>

          {/* Center Column - Compact Map & Enhanced KPIs */}
          <div className="flex-1 flex flex-col gap-2">
            {/* Smaller Global Network Visualization */}
            <div className="h-64">
              <HolographicMap 
                facilities={mockFacilities}
                onFacilityClick={handleFacilityClick}
              />
            </div>
            
            {/* Enhanced 3D KPI Cards */}
            <div className="flex-1 grid grid-cols-2 gap-2">
              {/* Flow Rate 3D KPI */}
              <div className="cyberpunk-card rounded-lg p-4 relative overflow-hidden group hover:scale-105 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(180,100%,20%)] to-transparent opacity-30"></div>
                <div className="absolute top-2 right-2 w-12 h-12 border-2 border-[hsl(180,100%,50%)] rounded-full flex items-center justify-center text-xs font-mono animate-rotate-3d">
                  <div className="w-2 h-2 bg-[hsl(180,100%,50%)] rounded-full animate-glow-pulse"></div>
                </div>
                <div className="relative z-10">
                  <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-2 tracking-wider">FLOW RATE</div>
                  <div className="text-3xl text-[hsl(180,100%,50%)] font-mono text-glow font-bold mb-1">24.8K</div>
                  <div className="text-sm text-gray-400 font-mono">L/min</div>
                  <div className="mt-2 w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[hsl(180,100%,50%)] to-[hsl(180,100%,70%)] rounded-full animate-data-flow" style={{width: '87%'}}></div>
                  </div>
                </div>
              </div>

              {/* Pressure 3D KPI */}
              <div className="cyberpunk-card rounded-lg p-4 relative overflow-hidden group hover:scale-105 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(45,100%,20%)] to-transparent opacity-30"></div>
                <div className="absolute top-2 right-2 w-12 h-12 border-2 border-[hsl(45,100%,50%)] rounded-full flex items-center justify-center text-xs font-mono animate-rotate-3d">
                  <div className="w-2 h-2 bg-[hsl(45,100%,50%)] rounded-full animate-glow-pulse"></div>
                </div>
                <div className="relative z-10">
                  <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-2 tracking-wider">PRESSURE</div>
                  <div className="text-3xl text-[hsl(45,100%,50%)] font-mono text-glow font-bold mb-1">4.2</div>
                  <div className="text-sm text-gray-400 font-mono">Bar</div>
                  <div className="mt-2 w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[hsl(45,100%,50%)] to-[hsl(45,100%,70%)] rounded-full animate-data-flow" style={{width: '72%'}}></div>
                  </div>
                </div>
              </div>

              {/* Temperature 3D KPI */}
              <div className="cyberpunk-card rounded-lg p-4 relative overflow-hidden group hover:scale-105 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(158,100%,20%)] to-transparent opacity-30"></div>
                <div className="absolute top-2 right-2 w-12 h-12 border-2 border-[hsl(158,100%,50%)] rounded-full flex items-center justify-center text-xs font-mono animate-rotate-3d">
                  <div className="w-2 h-2 bg-[hsl(158,100%,50%)] rounded-full animate-glow-pulse"></div>
                </div>
                <div className="relative z-10">
                  <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-2 tracking-wider">TEMPERATURE</div>
                  <div className="text-3xl text-[hsl(158,100%,50%)] font-mono text-glow font-bold mb-1">22.5°C</div>
                  <div className="text-sm text-gray-400 font-mono">Optimal</div>
                  <div className="mt-2 w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[hsl(158,100%,50%)] to-[hsl(158,100%,70%)] rounded-full animate-data-flow" style={{width: '94%'}}></div>
                  </div>
                </div>
              </div>

              {/* Turbidity 3D KPI */}
              <div className="cyberpunk-card rounded-lg p-4 relative overflow-hidden group hover:scale-105 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(280,100%,20%)] to-transparent opacity-30"></div>
                <div className="absolute top-2 right-2 w-12 h-12 border-2 border-[hsl(280,100%,50%)] rounded-full flex items-center justify-center text-xs font-mono animate-rotate-3d">
                  <div className="w-2 h-2 bg-[hsl(280,100%,50%)] rounded-full animate-glow-pulse"></div>
                </div>
                <div className="relative z-10">
                  <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-2 tracking-wider">TURBIDITY</div>
                  <div className="text-3xl text-[hsl(280,100%,50%)] font-mono text-glow font-bold mb-1">0.3</div>
                  <div className="text-sm text-gray-400 font-mono">NTU</div>
                  <div className="mt-2 w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[hsl(280,100%,50%)] to-[hsl(280,100%,70%)] rounded-full animate-data-flow" style={{width: '15%'}}></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Bottom Data Streams - Compact */}
            <div className="h-20">
              <FuturisticDataStreams />
            </div>
          </div>

          {/* Right Column - System Status & Gauges */}
          <div className="w-72 flex flex-col gap-2">
            {/* System Status Panel - Compact */}
            <div className="cyberpunk-card rounded-lg p-3" style={{ height: '160px' }}>
              <div className="text-sm text-[hsl(180,100%,50%)] mb-2 text-glow font-mono">
                SYSTEM STATUS
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-mono">Network Sync</span>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-[hsl(158,100%,50%)] rounded-full mr-2 animate-pulse" />
                    <span className="text-xs text-[hsl(158,100%,50%)] font-mono">ONLINE</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-mono">Data Integrity</span>
                  <span className="text-xs text-[hsl(158,100%,50%)] font-mono">99.7%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-mono">Security Status</span>
                  <span className="text-xs text-[hsl(158,100%,50%)] font-mono">SECURE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-mono">Backup Systems</span>
                  <span className="text-xs text-[hsl(45,100%,50%)] font-mono">STANDBY</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-300 font-mono">Maintenance Mode</span>
                  <span className="text-xs text-gray-400 font-mono">INACTIVE</span>
                </div>
              </div>
            </div>

            {/* 3D Gauges - Compact */}
            <div className="flex-1">
              <Advanced3DGauges />
            </div>
            
            {/* Enhanced Network Status Panel */}
            <div className="cyberpunk-card rounded-lg p-4 relative overflow-hidden" style={{ height: '120px' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-[hsl(180,100%,10%)] to-transparent opacity-50"></div>
              <div className="absolute top-0 right-0 w-16 h-16 border border-[hsl(180,100%,50%)] rounded-full opacity-20 animate-rotate-3d"></div>
              <div className="relative z-10">
                <div className="text-xs text-[hsl(180,100%,50%)] mb-2 text-glow font-mono tracking-wider">
                  NETWORK STATUS
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 bg-[hsl(158,100%,50%)] rounded-full animate-glow-pulse mb-1" />
                    <span className="text-xs text-[hsl(158,100%,50%)] font-mono font-bold">ONLINE</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-sm text-[hsl(158,100%,50%)] font-mono font-bold text-glow">99.7%</span>
                    <span className="text-xs text-gray-400 font-mono">Integrity</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-[hsl(158,100%,50%)] font-mono font-bold">SECURE</span>
                    <span className="text-xs text-gray-400 font-mono">Security</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-xs text-[hsl(45,100%,50%)] font-mono font-bold">STANDBY</span>
                    <span className="text-xs text-gray-400 font-mono">Backup</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient Glow Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-[hsl(180,100%,50%)] rounded-full opacity-5 blur-3xl animate-float" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[hsl(270,100%,50%)] rounded-full opacity-5 blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-[hsl(158,100%,50%)] rounded-full opacity-5 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  );
}
