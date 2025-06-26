export function HerculesLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer hexagonal frame */}
      <path
        d="M60 10 L95 30 L95 70 L60 90 L25 70 L25 30 Z"
        stroke="#ffffff"
        strokeWidth="2"
        fill="none"
        opacity="0.8"
      />
      
      {/* Inner hexagonal structure */}
      <g transform="translate(60,60)">
        {/* Central hexagonal core */}
        <path
          d="M0,-15 L13,-7.5 L13,7.5 L0,15 L-13,7.5 L-13,-7.5 Z"
          fill="#ffffff"
          opacity="0.9"
        />
        
        {/* Geometric pattern elements */}
        <path
          d="M-25,-15 L-13,-7.5 L-25,0 L-13,7.5 L-25,15"
          stroke="#ffffff"
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />
        
        <path
          d="M25,-15 L13,-7.5 L25,0 L13,7.5 L25,15"
          stroke="#ffffff"
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />
        
        {/* Top and bottom connecting lines */}
        <path
          d="M-13,-7.5 L0,-15 L13,-7.5"
          stroke="#ffffff"
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />
        
        <path
          d="M-13,7.5 L0,15 L13,7.5"
          stroke="#ffffff"
          strokeWidth="1.5"
          fill="none"
          opacity="0.7"
        />
        
        {/* Corner accent dots */}
        <circle cx="-20" cy="-12" r="1.5" fill="#ffffff" opacity="0.8" />
        <circle cx="20" cy="-12" r="1.5" fill="#ffffff" opacity="0.8" />
        <circle cx="-20" cy="12" r="1.5" fill="#ffffff" opacity="0.8" />
        <circle cx="20" cy="12" r="1.5" fill="#ffffff" opacity="0.8" />
      </g>
    </svg>
  );
}

export function HerculesTextLogo({ className = "text-xl font-bold" }: { className?: string }) {
  return (
    <div className={`${className} font-mono tracking-wider text-white`}>
      <div className="flex items-baseline space-x-2">
        <span className="text-2xl font-bold tracking-wide">HERCULES</span>
        <span className="text-sm font-normal tracking-wider opacity-80">v2.0</span>
      </div>
    </div>
  );
}