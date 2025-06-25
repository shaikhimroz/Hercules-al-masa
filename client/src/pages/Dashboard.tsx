import { useState } from "react";
import { FacilityCard } from "@/components/FacilityCard";
import { WorldMap } from "@/components/WorldMap";
import { ProductionGauges } from "@/components/ProductionGauges";
import { RealtimeCharts } from "@/components/RealtimeCharts";
import { AnalyticsPanel } from "@/components/AnalyticsPanel";
import { mockFacilities, aggregateMetrics } from "@/lib/mockData";
import { Facility } from "@shared/schema";

export default function Dashboard() {
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(null);

  const handleFacilityClick = (facility: Facility) => {
    setSelectedFacility(facility);
    // TODO: Navigate to facility detail page
    console.log('Selected facility:', facility);
  };

  return (
    <div className="h-screen overflow-hidden">
      {/* Background Particles */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0" id="particles-bg">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-[hsl(180,100%,50%)] rounded-full opacity-30 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Main Grid Container */}
      <div className="h-screen p-4 grid grid-cols-12 grid-rows-6 gap-4">
        
        {/* Header Control Panel */}
        <div className="col-span-12 row-span-1 glass-morphism rounded-lg p-4 flex items-center justify-between relative overflow-hidden">
          {/* Data Flow Particles */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="data-particle" style={{ top: '50%', animationDelay: '0s' }} />
            <div className="data-particle" style={{ top: '30%', animationDelay: '1s' }} />
            <div className="data-particle" style={{ top: '70%', animationDelay: '2s' }} />
          </div>
          
          <div className="flex items-center space-x-6 z-10">
            <div className="text-2xl font-bold text-[hsl(180,100%,50%)] text-glow font-mono">
              <i className="fas fa-water mr-2"></i>AQUA-TECH CONTROL CENTER
            </div>
            <div className="text-sm text-[hsl(158,100%,50%)] font-mono">
              <span>{new Date().toLocaleString()} UTC</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 z-10">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-[hsl(158,100%,50%)] rounded-full animate-glow-pulse"></div>
              <span className="text-sm font-mono">SYSTEM OPERATIONAL</span>
            </div>
            <div className="text-sm text-[hsl(45,100%,50%)] font-mono">
              <i className="fas fa-shield-alt mr-1"></i>SECURITY: ACTIVE
            </div>
          </div>
        </div>

        {/* Facility Status Grid (Left Side) */}
        <div className="col-span-3 row-span-5 grid grid-cols-2 gap-2">
          {mockFacilities.slice(0, 8).map((facility) => (
            <FacilityCard
              key={facility.id}
              facility={facility}
              onClick={() => handleFacilityClick(facility)}
            />
          ))}
          
          {/* Network Status Summary */}
          <div className="col-span-2 holographic rounded-lg p-3 relative">
            <div className="text-xs text-[hsl(180,100%,50%)] mb-2 font-mono text-glow">
              NETWORK STATUS
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center">
                <div className="text-lg text-[hsl(158,100%,50%)] text-glow font-mono font-bold">
                  {aggregateMetrics.operationalCount}
                </div>
                <div className="text-xs font-mono">ONLINE</div>
              </div>
              <div className="text-center">
                <div className="text-lg text-[hsl(45,100%,50%)] text-glow font-mono font-bold">
                  {aggregateMetrics.warningCount}
                </div>
                <div className="text-xs font-mono">WARNING</div>
              </div>
              <div className="text-center">
                <div className="text-lg text-red-500 text-glow font-mono font-bold">
                  {aggregateMetrics.offlineCount}
                </div>
                <div className="text-xs font-mono">OFFLINE</div>
              </div>
              <div className="text-center">
                <div className="text-lg text-[hsl(180,100%,50%)] text-glow font-mono font-bold">
                  92%
                </div>
                <div className="text-xs font-mono">UPTIME</div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive World Map (Center) */}
        <WorldMap 
          facilities={mockFacilities}
          onFacilityClick={handleFacilityClick}
        />

        {/* Production Metrics (Top Right) */}
        <ProductionGauges />

        {/* Real-time Charts Grid */}
        <RealtimeCharts />

        {/* Bottom Analytics Panel */}
        <AnalyticsPanel />
      </div>
    </div>
  );
}
