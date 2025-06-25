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
            <linearGradient id="networkBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(180, 100%, 20%)" stopOpacity="0.1"/>
              <stop offset="100%" stopColor="hsl(195, 100%, 30%)" stopOpacity="0.05"/>
            </linearGradient>
            
            <filter id="nodeGlow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            
            <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                    refX="0" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="hsl(180, 100%, 60%)" opacity="0.8"/>
            </marker>
          </defs>
          
          {/* Network Topology Background */}
          <rect width="100%" height="100%" fill="url(#networkBg)"/>
          
          {/* Facility Network Nodes positioned at real coordinates */}
          {facilities.map((facility, index) => {
            const position = getFacilityPosition(facility);
            const x = (parseFloat(position.left) / 100) * 120;
            const y = (parseFloat(position.top) / 100) * 80;
            
            return (
              <g key={facility.id}>
                {/* Network Node */}
                <circle 
                  cx={x} cy={y} r="4" 
                  fill={getStatusColor(facility.status)} 
                  stroke="hsl(180, 100%, 70%)" 
                  strokeWidth="1.5"
                  filter="url(#nodeGlow)"
                  opacity="0.9"
                >
                  <animate attributeName="r" values="3;5;3" dur={`${2 + index * 0.3}s`} repeatCount="indefinite"/>
                </circle>
                
                {/* Facility Label */}
                <text 
                  x={x} y={y - 8} 
                  textAnchor="middle" 
                  fill="hsl(180, 100%, 90%)" 
                  fontSize="2.5"
                  opacity="0.8"
                >
                  {facility.name.split(' ')[0]}
                </text>
                
                {/* Data Transfer Indicator */}
                <circle 
                  cx={x} cy={y} r="6" 
                  fill="none" 
                  stroke="hsl(195, 100%, 60%)" 
                  strokeWidth="0.5"
                  opacity="0.6"
                >
                  <animate attributeName="r" values="6;12;6" dur="4s" repeatCount="indefinite"/>
                  <animate attributeName="opacity" values="0.6;0;0.6" dur="4s" repeatCount="indefinite"/>
                </circle>
              </g>
            );
          })}
          
          {/* Primary Network Backbone - Riyadh as Central Hub */}
          <g stroke="hsl(180, 100%, 50%)" strokeWidth="1" opacity="0.7">
            {/* Central Hub Ring */}
            <circle cx="60" cy="40" r="25" fill="none" strokeDasharray="3,2">
              <animate attributeName="stroke-dashoffset" values="0;5" dur="2s" repeatCount="indefinite"/>
            </circle>
            
            {/* Primary Connections from Riyadh */}
            <line x1="60" y1="40" x2="85" y2="35" markerEnd="url(#arrowhead)">
              <animate attributeName="stroke-dasharray" values="0,50;25,25;50,0" dur="3s" repeatCount="indefinite"/>
            </line>
            <line x1="60" y1="40" x2="25" y2="55" markerEnd="url(#arrowhead)">
              <animate attributeName="stroke-dasharray" values="0,50;25,25;50,0" dur="2.5s" repeatCount="indefinite"/>
            </line>
            <line x1="60" y1="40" x2="95" y2="60" markerEnd="url(#arrowhead)">
              <animate attributeName="stroke-dasharray" values="0,50;25,25;50,0" dur="3.5s" repeatCount="indefinite"/>
            </line>
          </g>
          
          {/* Secondary Network Mesh */}
          <g stroke="hsl(195, 100%, 40%)" strokeWidth="0.8" opacity="0.5">
            {/* Regional Interconnections */}
            <line x1="25" y1="55" x2="85" y2="35">
              <animate attributeName="stroke-dasharray" values="0,40;20,20;40,0" dur="4s" repeatCount="indefinite"/>
            </line>
            <line x1="85" y1="35" x2="95" y2="60">
              <animate attributeName="stroke-dasharray" values="0,40;20,20;40,0" dur="3s" repeatCount="indefinite"/>
            </line>
          </g>
          
          {/* Data Flow Streams */}
          <g fill="hsl(195, 100%, 80%)" opacity="0.9">
            {[1,2,3,4,5].map((i) => (
              <circle key={i} r="1">
                <animateMotion dur={`${2 + i * 0.5}s`} repeatCount="indefinite">
                  <path d={`M60,40 Q${40 + i * 10},${20 + i * 5} ${20 + i * 15},${50 + i * 2}`}/>
                </animateMotion>
              </circle>
            ))}
          </g>
          
          {/* Network Performance Indicators */}
          <g opacity="0.8">
            {/* Bandwidth Usage */}
            <rect x="5" y="65" width="20" height="3" fill="hsl(180, 100%, 20%)" stroke="hsl(180, 100%, 60%)"/>
            <rect x="5" y="65" width={15 + Math.sin(animationFrame * 0.1) * 3} height="3" fill="hsl(120, 100%, 50%)"/>
            <text x="5" y="62" fill="hsl(180, 100%, 80%)" fontSize="2">BW</text>
            
            {/* Latency Indicator */}
            <rect x="95" y="65" width="20" height="3" fill="hsl(180, 100%, 20%)" stroke="hsl(180, 100%, 60%)"/>
            <rect x="95" y="65" width={8 + Math.cos(animationFrame * 0.08) * 2} height="3" fill="hsl(60, 100%, 50%)"/>
            <text x="95" y="62" fill="hsl(180, 100%, 80%)" fontSize="2">LAT</text>
          </g>
          
          {/* Network Topology Grid */}
          <g stroke="hsl(180, 100%, 30%)" strokeWidth="0.2" opacity="0.3">
            {[10,20,30,40,50,60,70,80,90,100,110].map(x => (
              <line key={x} x1={x} y1="0" x2={x} y2="80"/>
            ))}
            {[10,20,30,40,50,60,70].map(y => (
              <line key={y} x1="0" y1={y} x2="120" y2={y}/>
            ))}
          </g>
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