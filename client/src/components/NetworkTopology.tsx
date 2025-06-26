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
      "Riyadh": { x: 50, y: 40 }, // Center hub
      "Jeddah": { x: 20, y: 50 }, // West coast
      "Mecca": { x: 22, y: 58 }, // Southwest of Jeddah
      "Medina": { x: 24, y: 35 }, // Northwest of Riyadh
      "Dammam": { x: 85, y: 45 }, // East coast
      "Al-Khobar": { x: 88, y: 52 }, // Southeast coast
      "Jubail": { x: 82, y: 38 }, // Northeast coast
      "Tabuk": { x: 15, y: 20 }, // Northwest
      "Ha'il": { x: 35, y: 25 }, // North-central
      "Abha": { x: 35, y: 75 }, // South
    };
    return positions[facility.location] || { x: 50, y: 50 };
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
  const riyadhPos = riyadh ? getFacilityPosition(riyadh) : { x: 50, y: 40 };

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl overflow-hidden">
      {/* Clean Header Design */}
      <div className="absolute top-3 left-1/2 transform -translate-x-1/2 z-20 text-center">
        <div className="bg-slate-900/95 backdrop-blur-md rounded-2xl px-6 py-3 border border-cyan-500/20 shadow-2xl">
          <h3 className="text-cyan-400 text-xl font-bold tracking-wide mb-1">
            Live Network Monitoring
          </h3>
          <p className="text-slate-400 text-sm font-medium">Saudi Arabia Water Facilities</p>
          
          {/* Integrated Status Legend */}
          <div className="flex justify-center gap-4 mt-3 pt-3 border-t border-slate-700/40">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full shadow-sm"></div>
              <span className="text-slate-300 text-xs font-medium">Operational</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-amber-400 rounded-full shadow-sm"></div>
              <span className="text-slate-300 text-xs font-medium">Warning</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-red-400 rounded-full shadow-sm"></div>
              <span className="text-slate-300 text-xs font-medium">Offline</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-sm border border-yellow-500/50"></div>
              <span className="text-slate-300 text-xs font-medium">Hub</span>
            </div>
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