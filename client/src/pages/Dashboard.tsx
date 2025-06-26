import { useState } from "react";
import { useLocation } from "wouter";
import { FacilityCard } from "@/components/FacilityCard";
import { NetworkTopology } from "@/components/NetworkTopology";
import { LeftDashboardPanel } from "@/components/LeftDashboardPanel";
import { RightDashboardPanel } from "@/components/RightDashboardPanel";
import { CenterMetricsPanel } from "@/components/CenterMetricsPanel";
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
    <div className="h-screen overflow-hidden relative water-particles">
      {/* Subtle 3D Water Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {/* Gentle Water Ripples */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full border border-cyan-400/10"
              style={{
                left: `${20 + i * 10}%`,
                top: `${30 + (i % 3) * 20}%`,
                width: `${80 + i * 20}px`,
                height: `${80 + i * 20}px`,
                animation: `water-ripple ${8 + i * 2}s ease-in-out infinite`,
                animationDelay: `${i * 1.5}s`,
              }}
            />
          ))}
        </div>

        {/* Floating Water Droplets */}
        <div className="absolute inset-0">
          {[...Array(18)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-gradient-to-br from-cyan-400/25 to-blue-500/35 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
                animation: `wave-motion ${5 + Math.random() * 6}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        {/* Dynamic Water Currents */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute h-1 bg-gradient-to-r from-transparent via-cyan-400/15 to-transparent"
              style={{
                top: `${15 + i * 15}%`,
                width: '100%',
                animation: `water-current ${8 + i * 2}s linear infinite`,
                animationDelay: `${i * 1.2}s`,
              }}
            />
          ))}
        </div>

        {/* Flowing Wave Lines */}
        <div className="absolute inset-0">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full opacity-10"
              style={{
                top: `${25 + i * 20}%`,
                height: '3px',
                background: `linear-gradient(90deg, transparent, hsla(195, 100%, 70%, 0.6), transparent)`,
                borderRadius: '50%',
                animation: `water-current ${12 + i * 3}s ease-in-out infinite`,
                animationDelay: `${i * 2}s`,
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

        {/* Main Content Area - Three Column Layout with Center Metrics */}
        <div className="flex-1 flex gap-2 min-h-0">
          {/* Left Dashboard Panel */}
          <div className="w-80">
            <LeftDashboardPanel />
          </div>

          {/* Center - Metrics and Network Topology */}
          <div className="flex-1 flex flex-col gap-2">
            <CenterMetricsPanel />
            <div className="flex-1">
              <NetworkTopology 
                facilities={mockFacilities}
                onFacilityClick={handleFacilityClick}
              />
            </div>
          </div>

          {/* Right Dashboard Panel */}
          <div className="w-80">
            <RightDashboardPanel />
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
