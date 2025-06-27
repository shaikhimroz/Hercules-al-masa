# Hercules UI/UX Design System - Recreation Prompt

## Project Overview
Create a modern full-stack web application using the **Hercules Cyberpunk Industrial Design System** - a sophisticated monitoring interface with advanced 3D visualizations, holographic effects, and futuristic aesthetics designed for industrial/enterprise applications.

## Core Design Philosophy
- **Cyberpunk Industrial Aesthetic**: Dark themes with neon accents and holographic effects
- **Dense Information Layout**: Maximum data visibility without scrolling
- **3D Visual Emphasis**: Canvas-based gauges, particles, and advanced animations
- **Professional Enterprise Feel**: Clean typography with technical/military styling
- **Real-time Monitoring Focus**: Live data streams and status indicators

## Color Palette (Exact Implementation)

### Primary Colors
```css
/* Emerald System (Primary) */
--emerald-400: #10b981
--emerald-500: #059669
--emerald-500/20: rgba(5, 150, 105, 0.2)

/* Cyan Technology */
--cyan-400: #06b6d4
--cyan-500: #0891b2
--cyan-500/30: rgba(8, 145, 178, 0.3)

/* Purple Quality/Analytics */
--purple-400: #a855f7
--purple-500: #9333ea
--purple-500/20: rgba(147, 51, 234, 0.2)

/* Blue Information */
--blue-400: #3b82f6
--blue-500: #2563eb

/* Yellow/Orange Warnings */
--yellow-400: #fbbf24
--orange-400: #fb923c

/* Red Alerts/Offline */
--red-400: #f87171
--red-500: #ef4444
```

### Background System
```css
/* Primary Backgrounds */
--slate-900: #0f172a
--slate-800: #1e293b
--slate-700: #334155

/* Glass/Backdrop Effects */
bg-slate-900/95 backdrop-blur-lg
bg-slate-800/80 backdrop-blur-sm
bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900
```

## Component Architecture Patterns

### 1. Cyberpunk Card Container
```jsx
<div className="bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-lg border border-emerald-500/30 rounded-xl p-4 shadow-2xl relative overflow-hidden">
  {/* Background Effects */}
  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5"></div>
  <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent animate-pulse"></div>
  
  <div className="relative z-10">
    {/* Content */}
  </div>
</div>
```

### 2. Section Headers with Live Indicators
```jsx
<div className="flex items-center gap-2 mb-3">
  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
  <h3 className="text-emerald-400 font-semibold tracking-wide">Section Title</h3>
  <div className="flex items-center gap-2 ml-auto">
    <div className="text-emerald-400 text-xs font-mono">LIVE</div>
  </div>
</div>
```

### 3. Status Indicators System
```jsx
const getStatusColor = (status: string) => {
  switch (status) {
    case "operational": return "#10b981"; // Emerald
    case "warning": return "#fbbf24";     // Yellow
    case "offline": return "#f87171";     // Red
    case "optimal": return "#06b6d4";     // Cyan
    default: return "#3b82f6";            // Blue
  }
};
```

## Advanced Animation Patterns

### 1. CSS Keyframes (Add to index.css)
```css
@keyframes matrix-rain {
  0% { transform: translateY(-100vh); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(100vh); opacity: 0; }
}

@keyframes cyber-scan {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(200%); }
}

@keyframes particle-float {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(10px, -10px) rotate(90deg); }
  50% { transform: translate(-5px, -20px) rotate(180deg); }
  75% { transform: translate(-15px, -5px) rotate(270deg); }
}

@keyframes glow-pulse {
  0%, 100% { filter: drop-shadow(0 0 4px currentColor); opacity: 0.8; }
  50% { filter: drop-shadow(0 0 12px currentColor); opacity: 1; }
}

@keyframes data-flow {
  0% { transform: translateX(0) scale(1); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateX(100px) scale(1.2); opacity: 0; }
}
```

### 2. Canvas-Based 3D Gauges
```jsx
function Futuristic3DGauge({ value, max, color, label, size = 120 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.35;
    
    // Clear canvas
    ctx.clearRect(0, 0, size, size);
    
    // Outer ring with glow
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Progress arc with gradient
    const gradient = ctx.createLinearGradient(0, 0, size, size);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, color + '80');
    
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, -Math.PI / 2, (-Math.PI / 2) + (2 * Math.PI * value / max));
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;
    ctx.stroke();
    
    // Center value display
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${size * 0.15}px 'JetBrains Mono', monospace`;
    ctx.textAlign = 'center';
    ctx.fillText(value.toFixed(1), centerX, centerY + 5);
  }, [value, max, color, size]);

  return <canvas ref={canvasRef} width={size} height={size} className="drop-shadow-lg" />;
}
```

## Layout Patterns

### 1. Dense Grid Dashboard Layout
```jsx
<div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4">
  <div className="grid grid-cols-12 gap-4 h-screen">
    {/* Left Panel - 3 columns */}
    <div className="col-span-3 space-y-4">
      {/* Monitoring panels */}
    </div>
    
    {/* Center Panel - 6 columns */}
    <div className="col-span-6 relative">
      {/* Main visualization */}
    </div>
    
    {/* Right Panel - 3 columns */}
    <div className="col-span-3 space-y-4">
      {/* Analytics panels */}
    </div>
  </div>
</div>
```

### 2. Overlay Component Positioning
```jsx
{/* Top-left overlay */}
<div className="absolute top-4 left-4 z-20 w-64">
  {/* Water Quality Trends */}
</div>

{/* Top-right overlay */}
<div className="absolute top-4 right-4 z-20 w-48">
  {/* Treatment Efficiency */}
</div>

{/* Bottom overlay */}
<div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
  {/* Status legend */}
</div>
```

## Typography System

### Font Stack
```css
/* Primary: JetBrains Mono for technical data */
font-family: 'JetBrains Mono', 'Courier New', monospace;

/* Secondary: Inter for UI labels */
font-family: 'Inter', system-ui, sans-serif;
```

### Text Styling Patterns
```jsx
{/* Section Headers */}
<h3 className="text-emerald-400 font-semibold tracking-wide">

{/* Technical Values */}
<span className="text-white font-mono font-bold">

{/* Status Labels */}
<span className="text-xs font-mono text-emerald-400 bg-emerald-500/20 px-2 py-1 rounded">

{/* Descriptions */}
<span className="text-slate-400 text-xs">
```

## Particle Effects & Background Elements

### 1. Floating Particles
```jsx
{/* Energy particles */}
{Array.from({ length: 25 }, (_, i) => (
  <div
    key={i}
    className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-pulse"
    style={{
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 2}s`
    }}
  />
))}
```

### 2. Scanning Line Effects
```jsx
<div className="absolute inset-0 overflow-hidden pointer-events-none">
  <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-cyber-scan opacity-30"></div>
</div>
```

## Interactive Elements

### 1. Hover Effects
```css
.group:hover .group-hover\:text-glow {
  text-shadow: 0 0 8px currentColor;
}

.transition-all.duration-300:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}
```

### 2. Click States
```jsx
className="cursor-pointer hover:opacity-100 transition-opacity active:scale-95"
```

## Data Visualization Patterns

### 1. Mini Charts (Sparklines)
```jsx
function MiniSparkline({ data, color, width = 120, height = 40 }) {
  // Canvas implementation for trend lines
}
```

### 2. Progress Indicators
```jsx
<div className="relative w-8 h-8">
  <svg className="w-8 h-8 transform -rotate-90" viewBox="0 0 36 36">
    <circle cx="18" cy="18" r="16" stroke="rgb(71, 85, 105)" strokeWidth="2" fill="none" opacity="0.3" />
    <circle 
      cx="18" cy="18" r="16" 
      stroke={color} 
      strokeWidth="2" 
      fill="none"
      strokeDasharray={circumference}
      strokeDashoffset={offset}
      className="transition-all duration-1000 ease-out"
      style={{ filter: `drop-shadow(0 0 4px ${color})` }}
    />
  </svg>
</div>
```

## Implementation Requirements

### Technology Stack
- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS with custom cyberpunk theme
- **Charts**: Canvas API for custom visualizations
- **Icons**: Lucide React
- **Build**: Vite
- **Backend**: Express.js with TypeScript

### Key Dependencies
```json
{
  "@radix-ui/react-*": "latest",
  "tailwindcss": "latest",
  "framer-motion": "latest",
  "lucide-react": "latest"
}
```

### Custom CSS Variables
```css
:root {
  --text-glow: drop-shadow(0 0 4px currentColor);
  --cyber-grid: linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px);
}

.text-glow {
  filter: var(--text-glow);
}

.cyber-grid {
  background-image: var(--cyber-grid);
  background-size: 20px 20px;
}

.cyberpunk-card {
  background: linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(30, 41, 59, 0.85));
  backdrop-filter: blur(16px);
  border: 1px solid rgba(16, 185, 129, 0.3);
}
```

## Usage Instructions

1. **Apply this design system** to any monitoring/dashboard application
2. **Maintain exact color values** - no variations
3. **Use identical animation timings** and easing functions
4. **Follow component structure patterns** for consistency
5. **Implement Canvas-based visualizations** for 3D effects
6. **Layer overlays systematically** with proper z-indexing
7. **Apply typography hierarchy** consistently across all text

This design system ensures pixel-perfect recreation of the Hercules aesthetic across any new modules or applications while maintaining the sophisticated cyberpunk industrial theme.