import { Facility } from "@shared/schema";
import { WaterQualityCharts } from "./WaterQualityCharts";

interface NetworkTopologyProps {
  facilities: Facility[];
  onFacilityClick?: (facility: Facility) => void;
}

export function NetworkTopology({ facilities, onFacilityClick }: NetworkTopologyProps) {
  // Simple, clean coordinate mapping for Saudi Arabia
  const getFacilityPosition = (facility: Facility) => {
    const positions: Record<string, { x: number; y: number }> = {
      "Riyadh": { x: 52, y: 45 }, // Center hub - moved up from legend
      "Jeddah": { x: 25, y: 55 }, // West coast 
      "Mecca": { x: 27, y: 63 }, // Southwest of Jeddah
      "Medina": { x: 29, y: 40 }, // Northwest of Riyadh
      "Dammam": { x: 80, y: 50 }, // East coast
      "Al-Khobar": { x: 83, y: 57 }, // Southeast coast
      "Jubail": { x: 77, y: 43 }, // Northeast coast
      "Tabuk": { x: 20, y: 25 }, // Northwest
      "Ha'il": { x: 40, y: 30 }, // North-central
      "Abha": { x: 40, y: 75 }, // South - moved up from legend
    };
    return positions[facility.location] || { x: 50, y: 55 };
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational": return "#00ff88";
      case "warning": return "#ffaa00";
      case "offline": return "#ff4444";
      default: return "#00ccff";
    }
  };

  const riyadh = facilities.find(f => f.location === "Riyadh");
  const riyadhPos = riyadh ? getFacilityPosition(riyadh) : { x: 52, y: 45 };

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl overflow-hidden">
      {/* Header - Centered */}
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 text-center">
        <h3 className="text-cyan-400 text-lg font-semibold tracking-wide">
          Live Network Monitoring
        </h3>
        <p className="text-slate-400 text-sm">Saudi Arabia Water Facilities</p>
      </div>

      {/* Legend - Bottom Center */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20 bg-slate-900/95 backdrop-blur-sm rounded-lg px-6 py-3 border-2 border-cyan-500/40 shadow-lg shadow-cyan-500/20">
        <div className="flex gap-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-400 rounded-full shadow-lg shadow-green-400/50"></div>
            <span className="text-green-300 font-medium">Operational</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-400 rounded-full shadow-lg shadow-amber-400/50"></div>
            <span className="text-amber-300 font-medium">Warning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-400 rounded-full shadow-lg shadow-red-400/50"></div>
            <span className="text-red-300 font-medium">Offline</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-400 rounded-full border-2 border-yellow-500 shadow-lg shadow-yellow-400/50"></div>
            <span className="text-yellow-300 font-medium">Central Hub</span>
          </div>
        </div>
      </div>

      {/* SVG Network Visualization */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
        {/* Background Grid */}
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(148, 163, 184, 0.1)" strokeWidth="0.5"/>
          </pattern>
          
          {/* Glow Filter */}
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          {/* Arrow Marker */}
          <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                  refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#00ccff" opacity="0.8" />
          </marker>
        </defs>

        {/* Grid Background */}
        <rect width="100" height="100" fill="url(#grid)" />

        {/* Connection Lines from Riyadh Hub */}
        {facilities
          .filter(f => f.location !== "Riyadh")
          .map((facility, index) => {
            const pos = getFacilityPosition(facility);
            return (
              <line
                key={facility.id}
                x1={riyadhPos.x}
                y1={riyadhPos.y}
                x2={pos.x}
                y2={pos.y}
                stroke="#00ccff"
                strokeWidth="0.3"
                opacity="0.6"
                markerEnd="url(#arrowhead)"
                className="animate-pulse"
                style={{
                  animationDelay: `${index * 0.2}s`,
                  animationDuration: '3s'
                }}
              />
            );
          })}

        {/* Hub Ring around Riyadh */}
        <circle
          cx={riyadhPos.x}
          cy={riyadhPos.y}
          r="8"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="0.5"
          strokeDasharray="2,1"
          opacity="0.8"
        >
          <animateTransform
            attributeName="transform"
            attributeType="XML"
            type="rotate"
            from={`0 ${riyadhPos.x} ${riyadhPos.y}`}
            to={`360 ${riyadhPos.x} ${riyadhPos.y}`}
            dur="20s"
            repeatCount="indefinite"
          />
        </circle>

        {/* Facility Nodes */}
        {facilities.map((facility, index) => {
          const pos = getFacilityPosition(facility);
          const isHub = facility.location === "Riyadh";
          
          return (
            <g key={facility.id}>
              {/* Node Circle */}
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isHub ? "3" : "2"}
                fill={getStatusColor(facility.status)}
                stroke="white"
                strokeWidth="0.3"
                opacity="0.9"
                filter="url(#glow)"
                className="cursor-pointer hover:opacity-100 transition-opacity"
                onClick={() => onFacilityClick?.(facility)}
              >
                <animate
                  attributeName="r"
                  values={isHub ? "3;4;3" : "2;2.5;2"}
                  dur="2s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* City Label */}
              <text
                x={pos.x}
                y={pos.y - 4}
                textAnchor="middle"
                fontSize="2.5"
                fontWeight="600"
                fill="white"
                className="cursor-pointer font-mono"
                style={{
                  textShadow: '0 0 4px rgba(0,0,0,0.8)',
                  filter: 'drop-shadow(0 0 2px #00ccff)'
                }}
                onClick={() => onFacilityClick?.(facility)}
              >
                {facility.location}
              </text>

              {/* Hub Label for Riyadh */}
              {isHub && (
                <text
                  x={pos.x}
                  y={pos.y + 12}
                  textAnchor="middle"
                  fontSize="1.8"
                  fontWeight="500"
                  fill="#fbbf24"
                  className="font-mono"
                  style={{
                    textShadow: '0 0 4px rgba(0,0,0,0.8)'
                  }}
                >
                  CENTRAL HUB
                </text>
              )}
            </g>
          );
        })}

        {/* Data Flow Particles */}
        {facilities
          .filter(f => f.location !== "Riyadh")
          .slice(0, 3)
          .map((facility, index) => {
            const pos = getFacilityPosition(facility);
            return (
              <circle
                key={`particle-${facility.id}`}
                r="0.5"
                fill="#00ff88"
                opacity="0.8"
              >
                <animateMotion
                  dur={`${4 + index}s`}
                  repeatCount="indefinite"
                  path={`M${riyadhPos.x},${riyadhPos.y} L${pos.x},${pos.y}`}
                />
              </circle>
            );
          })}
      </svg>

      {/* Water Quality Charts Integration */}
      <WaterQualityCharts />
    </div>
  );
}