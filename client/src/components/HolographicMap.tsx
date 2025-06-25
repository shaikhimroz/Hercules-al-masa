import { Facility } from "@shared/schema";
import { getStatusColor } from "@/lib/mockData";
import { useState, useEffect } from "react";

interface HolographicMapProps {
  facilities: Facility[];
  onFacilityClick?: (facility: Facility) => void;
}

export function HolographicMap({ facilities, onFacilityClick }: HolographicMapProps) {
  const [hoveredFacility, setHoveredFacility] = useState<Facility | null>(null);
  const [animationFrame, setAnimationFrame] = useState(0);
  const [forceUpdate, setForceUpdate] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame(prev => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const getFacilityPosition = (facility: Facility) => {
    // Precise Saudi Arabia coordinate ranges based on actual geography
    const saudiLatRange = [16.3, 32.1];  // From southern border to northern tip
    const saudiLngRange = [34.5, 55.7];  // From Red Sea coast to Persian Gulf
    
    // Calculate position within the map bounds
    const latPercent = ((facility.latitude - saudiLatRange[0]) / (saudiLatRange[1] - saudiLatRange[0])) * 100;
    const lngPercent = ((facility.longitude - saudiLngRange[0]) / (saudiLngRange[1] - saudiLngRange[0])) * 100;
    
    // Apply map-specific adjustments for better positioning within the SVG bounds
    const adjustedLatPercent = Math.max(5, Math.min(95, latPercent));
    const adjustedLngPercent = Math.max(10, Math.min(90, lngPercent));
    
    return {
      top: `${100 - adjustedLatPercent}%`,
      left: `${adjustedLngPercent}%`,
    };
  };

  return (
    <div className="cyberpunk-card rounded-lg p-4 relative overflow-hidden h-full">
      {/* Header */}
      <div className="text-sm text-[hsl(180,100%,50%)] mb-3 text-glow font-mono">
        SAUDI ARABIA NETWORK MAP
      </div>
      
      {/* Holographic background grid */}
      <div className="absolute inset-4 cyber-grid opacity-30" />
      
      {/* Saudi Arabia Map - Real Geographic Boundaries */}
      <div className="absolute inset-4 w-full h-5/6" key={`saudi-map-${animationFrame}`}>
        <svg 
          viewBox="0 0 120 80" 
          className="w-full h-full"
          style={{ 
            filter: 'drop-shadow(0 0 15px hsl(180, 100%, 50%)) drop-shadow(0 0 25px hsl(180, 100%, 30%))',
            transform: `perspective(1000px) rotateX(${Math.sin(animationFrame * 0.02) * 5}deg)`
          }}
          key="saudi-arabia-svg"
        >
          <defs>
            <linearGradient id="networkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(180, 100%, 50%)" stopOpacity="0.3"/>
              <stop offset="50%" stopColor="hsl(195, 100%, 60%)" stopOpacity="0.2"/>
              <stop offset="100%" stopColor="hsl(212, 100%, 50%)" stopOpacity="0.1"/>
            </linearGradient>
            
            <filter id="holographicGlow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            
            <filter id="dataFlow">
              <feGaussianBlur stdDeviation="1" result="softGlow"/>
              <feMerge>
                <feMergeNode in="softGlow"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Holographic Grid Pattern */}
          <pattern id="cyberGrid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="hsl(180, 100%, 40%)" strokeWidth="0.3" opacity="0.5"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#cyberGrid)" opacity="0.3"/>
          
          {/* Central Network Hub */}
          <circle 
            cx="60" cy="40" r="15" 
            fill="url(#networkGradient)" 
            stroke="hsl(180, 100%, 70%)" 
            strokeWidth="2"
            filter="url(#holographicGlow)"
            opacity="0.7"
          >
            <animate attributeName="r" values="12;18;12" dur="3s" repeatCount="indefinite"/>
          </circle>
          
          {/* Network Connection Lines */}
          <g stroke="hsl(180, 100%, 60%)" strokeWidth="1.5" opacity="0.6" filter="url(#dataFlow)">
            <line x1="60" y1="40" x2="20" y2="20">
              <animate attributeName="stroke-dasharray" values="0,100;50,50;100,0" dur="2s" repeatCount="indefinite"/>
            </line>
            <line x1="60" y1="40" x2="100" y2="25">
              <animate attributeName="stroke-dasharray" values="0,100;50,50;100,0" dur="2.5s" repeatCount="indefinite"/>
            </line>
            <line x1="60" y1="40" x2="30" y2="65">
              <animate attributeName="stroke-dasharray" values="0,100;50,50;100,0" dur="1.8s" repeatCount="indefinite"/>
            </line>
            <line x1="60" y1="40" x2="90" y2="55">
              <animate attributeName="stroke-dasharray" values="0,100;50,50;100,0" dur="2.2s" repeatCount="indefinite"/>
            </line>
          </g>
          
          {/* Data Flow Particles */}
          <g fill="hsl(195, 100%, 80%)" opacity="0.8">
            <circle r="1.5">
              <animateMotion dur="3s" repeatCount="indefinite">
                <path d="M60,40 L20,20"/>
              </animateMotion>
            </circle>
            <circle r="1.5">
              <animateMotion dur="4s" repeatCount="indefinite">
                <path d="M60,40 L100,25"/>
              </animateMotion>
            </circle>
            <circle r="1.5">
              <animateMotion dur="2.5s" repeatCount="indefinite">
                <path d="M60,40 L30,65"/>
              </animateMotion>
            </circle>
          </g>
          
          {/* Holographic Scanner Sweep */}
          <line 
            x1="0" y1={Math.sin(animationFrame * 0.05) * 40 + 40} 
            x2="120" y2={Math.sin(animationFrame * 0.05) * 40 + 40}
            stroke="hsl(180, 100%, 80%)" 
            strokeWidth="0.5" 
            opacity={Math.abs(Math.sin(animationFrame * 0.05)) * 0.7}
          />
          
          {/* Network Status Indicators */}
          <g opacity="0.9">
            <rect x="5" y="5" width="15" height="8" rx="2" fill="hsl(180, 100%, 30%)" stroke="hsl(180, 100%, 70%)"/>
            <text x="12.5" y="10" textAnchor="middle" fill="hsl(180, 100%, 90%)" fontSize="3">NET</text>
            
            <rect x="100" y="5" width="15" height="8" rx="2" fill="hsl(120, 100%, 30%)" stroke="hsl(120, 100%, 70%)"/>
            <text x="107.5" y="10" textAnchor="middle" fill="hsl(120, 100%, 90%)" fontSize="3">SYNC</text>
          </g>
          
          {/* 3D Holographic Border */}
          <rect 
            x="2" y="2" width="116" height="76" 
            fill="none" 
            stroke="hsl(180, 100%, 50%)" 
            strokeWidth="1"
            strokeDasharray="5,5"
            opacity="0.6"
          >
            <animate attributeName="stroke-dashoffset" values="0;10" dur="1s" repeatCount="indefinite"/>
          </rect>
        </svg>
      </div>
      
      {/* Facility Markers with 3D enhancement */}
      <div className="absolute inset-4 w-full h-5/6">
        {facilities.map((facility, index) => {
          const position = getFacilityPosition(facility);
          const statusColor = getStatusColor(facility.status);
          const isHovered = hoveredFacility?.id === facility.id;
          
          return (
            <div
              key={facility.id}
              className="facility-marker absolute group cursor-pointer"
              style={{
                ...position,
                transform: `${isHovered ? 'scale(1.8)' : 'scale(1)'} perspective(100px) rotateY(${animationFrame}deg)`,
                zIndex: isHovered ? 20 : 5,
                transition: 'all 0.3s ease',
              }}
              onClick={() => onFacilityClick?.(facility)}
              onMouseEnter={() => setHoveredFacility(facility)}
              onMouseLeave={() => setHoveredFacility(null)}
            >
              {/* 3D Facility marker */}
              <div className="relative">
                {/* Base shadow */}
                <div 
                  className="absolute inset-0 w-6 h-6 rounded-full blur-sm"
                  style={{ backgroundColor: statusColor, opacity: 0.3, transform: 'translateY(2px)' }}
                />
                
                {/* Main marker */}
                <div 
                  className="w-6 h-6 rounded-full relative overflow-hidden animate-cyber-breathe"
                  style={{
                    backgroundColor: statusColor,
                    boxShadow: `0 0 20px ${statusColor}, inset 0 2px 4px rgba(255,255,255,0.3)`,
                  }}
                >
                  {/* Inner highlight */}
                  <div 
                    className="absolute top-1 left-1 w-2 h-2 rounded-full"
                    style={{ backgroundColor: 'rgba(255,255,255,0.7)' }}
                  />
                  
                  {/* Pulsing rings */}
                  {[1, 2, 3].map((ring) => (
                    <div
                      key={ring}
                      className="absolute inset-0 rounded-full border-2 opacity-60 animate-ping"
                      style={{
                        borderColor: statusColor,
                        animationDelay: `${ring * 0.5}s`,
                        transform: `scale(${1 + ring * 0.5})`,
                      }}
                    />
                  ))}
                </div>
                
                {/* Data connection lines */}
                {isHovered && (
                  <svg className="absolute -inset-10 w-20 h-20 pointer-events-none">
                    <circle
                      cx="50%"
                      cy="50%"
                      r="30"
                      fill="none"
                      stroke={statusColor}
                      strokeWidth="1"
                      strokeDasharray="2,2"
                      opacity="0.5"
                    >
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        values="0 40 40;360 40 40"
                        dur="3s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </svg>
                )}
                
                {/* Enhanced tooltip */}
                {isHovered && (
                  <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cyberpunk-card border-2 rounded px-3 py-2 text-xs whitespace-nowrap z-30 pointer-events-none animate-float">
                    <div className="text-[hsl(180,100%,50%)] font-mono font-bold text-glow">
                      {facility.location.toUpperCase()}
                    </div>
                    <div className="text-white font-mono">
                      {facility.dailyProduction.toLocaleString()} m³/day
                    </div>
                    <div style={{ color: statusColor }} className="font-mono font-bold">
                      {facility.efficiency}% efficiency
                    </div>
                    <div className="text-xs text-gray-400 font-mono">
                      Status: {facility.status.toUpperCase()}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Enhanced network connections */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
        <defs>
          <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(180, 100%, 50%)" stopOpacity="0.8"/>
            <stop offset="50%" stopColor="hsl(195, 100%, 60%)" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="hsl(212, 100%, 50%)" stopOpacity="0.2"/>
          </linearGradient>
          <filter id="connectionGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Dynamic network grid */}
        {[...Array(8)].map((_, i) => (
          <g key={i}>
            <line 
              x1={`${10 + i * 12}%`} 
              y1="10%" 
              x2={`${90 - i * 8}%`} 
              y2="90%" 
              stroke="url(#connectionGradient)"
              strokeWidth="1" 
              filter="url(#connectionGlow)"
              strokeDasharray="5,10"
              opacity="0.6"
            >
              <animate attributeName="stroke-dashoffset" values="0;15" dur={`${2 + i * 0.3}s`} repeatCount="indefinite"/>
            </line>
            <line 
              x1="10%" 
              y1={`${20 + i * 10}%`} 
              x2="90%" 
              y2={`${30 + i * 8}%`} 
              stroke="url(#connectionGradient)"
              strokeWidth="1" 
              filter="url(#connectionGlow)"
              strokeDasharray="3,7"
              opacity="0.4"
            >
              <animate attributeName="stroke-dashoffset" values="15;0" dur={`${3 + i * 0.2}s`} repeatCount="indefinite"/>
            </line>
          </g>
        ))}
      </svg>
      
      {/* Status overlay */}
      <div className="absolute top-4 right-4 cyberpunk-card rounded px-3 py-2">
        <div className="text-xs text-[hsl(180,100%,50%)] font-mono text-glow mb-1">
          NETWORK STATUS
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-[hsl(158,100%,50%)] rounded-full animate-glow-pulse" />
          <span className="text-xs text-white font-mono">ONLINE</span>
        </div>
      </div>
    </div>
  );
}