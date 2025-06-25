import { Facility } from "@shared/schema";
import { getStatusColor } from "@/lib/mockData";
import { calculateCircularProgress } from "@/lib/chartUtils";

interface FacilityCardProps {
  facility: Facility;
  onClick?: () => void;
}

export function FacilityCard({ facility, onClick }: FacilityCardProps) {
  const statusColor = getStatusColor(facility.status);
  const { circumference, offset } = calculateCircularProgress(facility.efficiency);

  return (
    <div 
      className="cyberpunk-card rounded-lg p-2 relative group hover:scale-105 transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      {/* Status Indicator */}
      <div 
        className="absolute top-1 right-1 w-2 h-2 rounded-full status-indicator"
        style={{ backgroundColor: statusColor }}
      />
      
      {/* Location Label */}
      <div className="text-xs text-[hsl(180,100%,50%)] mb-1 text-glow font-mono">
        {facility.location.replace(' Water Treatment Plant', '').toUpperCase()}
      </div>
      
      {/* Compact Progress Ring */}
      <div className="text-center">
        <svg className="w-8 h-8 mx-auto progress-ring" viewBox="0 0 32 32">
          {/* Background Circle */}
          <circle 
            cx="16" 
            cy="16" 
            r="12" 
            fill="none" 
            stroke="rgba(255,255,255,0.1)" 
            strokeWidth="2"
          />
          {/* Progress Circle */}
          <circle 
            cx="16" 
            cy="16" 
            r="12" 
            fill="none" 
            stroke={statusColor}
            strokeWidth="2" 
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="animate-glow-pulse transition-all duration-1000"
            style={{
              filter: `drop-shadow(0 0 4px ${statusColor})`,
            }}
          />
        </svg>
        
        {/* Production Value */}
        <div className="text-xs mt-1 font-mono">
          {(facility.dailyProduction / 1000).toFixed(1)}K
        </div>
      </div>
      
      {/* Efficiency */}
      <div className="text-xs text-center">
        <div 
          className="font-bold text-glow"
          style={{ color: statusColor }}
        >
          {facility.efficiency}%
        </div>
      </div>
      
      {/* Compact Data Flow Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg">
        <div className="w-1 h-1 bg-[hsl(180,100%,50%)] rounded-full absolute top-1/2 opacity-60 animate-data-flow" />
      </div>
    </div>
  );
}
