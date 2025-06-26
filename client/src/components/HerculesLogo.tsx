export function HerculesLogo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hexagonal outer frame */}
      <path
        d="M50 5 L85 25 L85 75 L50 95 L15 75 L15 25 Z"
        stroke="url(#logoGradient)"
        strokeWidth="3"
        fill="none"
        opacity="0.8"
      />
      
      {/* Inner geometric pattern - representing water flow and industrial strength */}
      <g transform="translate(50,50)">
        {/* Central diamond core */}
        <path
          d="M0,-20 L15,0 L0,20 L-15,0 Z"
          fill="url(#coreGradient)"
          opacity="0.9"
        />
        
        {/* Water flow lines */}
        <path
          d="M-25,-10 Q0,-15 25,-10"
          stroke="url(#flowGradient)"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M-25,0 Q0,5 25,0"
          stroke="url(#flowGradient)"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M-25,10 Q0,15 25,10"
          stroke="url(#flowGradient)"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
        />
        
        {/* Industrial strength elements */}
        <circle cx="-20" cy="-20" r="2" fill="url(#accentGradient)" opacity="0.8" />
        <circle cx="20" cy="-20" r="2" fill="url(#accentGradient)" opacity="0.8" />
        <circle cx="-20" cy="20" r="2" fill="url(#accentGradient)" opacity="0.8" />
        <circle cx="20" cy="20" r="2" fill="url(#accentGradient)" opacity="0.8" />
      </g>
      
      {/* Gradient definitions */}
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00ffff" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#00ff88" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0088ff" stopOpacity="0.7" />
        </linearGradient>
        
        <linearGradient id="coreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00ffff" stopOpacity="0.6" />
        </linearGradient>
        
        <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00ff88" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#00ffff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00ff88" stopOpacity="0.3" />
        </linearGradient>
        
        <radialGradient id="accentGradient">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="100%" stopColor="#00ffff" stopOpacity="0.5" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function HerculesTextLogo({ className = "text-xl font-bold" }: { className?: string }) {
  return (
    <div className={`${className} font-mono tracking-wider`}>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-cyan-400">
        HERCULES
      </span>
    </div>
  );
}