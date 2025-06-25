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
              ⚡ AQUA-TECH NEURAL COMMAND CENTER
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

        {/* Main Content Area */}
        <div className="flex-1 flex gap-2">
          {/* Left Sidebar - Facility Status */}
          <div className="w-60 flex flex-col gap-1 overflow-hidden">
            <div className="text-xs text-[hsl(180,100%,50%)] font-mono text-glow mb-2">
              FACILITY NETWORK STATUS
            </div>
            <div className="flex-1 space-y-1 overflow-y-auto">
              {mockFacilities.slice(0, 10).map((facility) => (
                <FacilityCard
                  key={facility.id}
                  facility={facility}
                  onClick={() => handleFacilityClick(facility)}
                />
              ))}
            </div>
            
            {/* Network Summary */}
            <div className="cyberpunk-card rounded-md p-2 mt-2">
              <div className="text-xs text-[hsl(180,100%,50%)] font-mono text-glow mb-1">
                NETWORK SUMMARY
              </div>
              <div className="grid grid-cols-2 gap-1 text-xs font-mono">
                <div className="text-center">
                  <div className="text-[hsl(158,100%,50%)] text-glow font-bold">
                    {aggregateMetrics.operationalCount}
                  </div>
                  <div className="text-gray-400">ONLINE</div>
                </div>
                <div className="text-center">
                  <div className="text-[hsl(45,100%,50%)] text-glow font-bold">
                    {aggregateMetrics.warningCount}
                  </div>
                  <div className="text-gray-400">ALERT</div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column - Map */}
          <div className="flex-1">
            <HolographicMap 
              facilities={mockFacilities}
              onFacilityClick={handleFacilityClick}
            />
          </div>

          {/* Right Column - Gauges */}
          <div className="w-80">
            <Advanced3DGauges />
          </div>
        </div>

        {/* Bottom Section - Data Streams */}
        <div className="h-64 flex-shrink-0">
          <FuturisticDataStreams />
        </div>

        {/* Analytics Footer */}
        <div className="h-48 flex-shrink-0">
          <AdvancedAnalyticsPanels />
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
