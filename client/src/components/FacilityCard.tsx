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
      className="holographic rounded-lg p-3 relative group hover:scale-105 transition-all duration-300 cursor-pointer"
      onClick={onClick}
    >
      {/* Status Indicator */}
      <div 
        className="absolute top-2 right-2 w-3 h-3 rounded-full status-indicator"
        style={{ backgroundColor: statusColor }}
      />
      
      {/* Location Label */}
      <div className="text-xs text-[hsl(180,100%,50%)] mb-2 text-glow font-mono">
        {facility.location.toUpperCase()}
      </div>
      
      {/* Progress Ring */}
      <div className="text-center">
        <svg className="w-16 h-16 mx-auto progress-ring" viewBox="0 0 40 40">
          {/* Background Circle */}
          <circle 
            cx="20" 
            cy="20" 
            r="15" 
            fill="none" 
            stroke="rgba(255,255,255,0.1)" 
            strokeWidth="2"
          />
          {/* Progress Circle */}
          <circle 
            cx="20" 
            cy="20" 
            r="15" 
            fill="none" 
            stroke={statusColor}
            strokeWidth="2" 
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="animate-glow-pulse transition-all duration-1000"
            style={{
              filter: `drop-shadow(0 0 6px ${statusColor})`,
            }}
          />
        </svg>
        
        {/* Production Value */}
        <div className="text-xs mt-1 font-mono">
          {facility.dailyProduction.toLocaleString()} m³
        </div>
      </div>
      
      {/* Efficiency */}
      <div className="text-xs text-center mt-2">
        <div 
          className="font-bold text-glow"
          style={{ color: statusColor }}
        >
          {facility.efficiency}%
        </div>
      </div>
      
      {/* Data Flow Animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg">
        <div className="data-particle" style={{ top: '50%', animationDelay: '0s' }} />
        <div className="data-particle" style={{ top: '30%', animationDelay: '1s' }} />
        <div className="data-particle" style={{ top: '70%', animationDelay: '2s' }} />
      </div>
    </div>
  );
}
