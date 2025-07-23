# Quick Start Guide

## Installation

```bash
npm install hercules-design-system
# or
yarn add hercules-design-system
```

## Basic Setup

### 1. Wrap your app with HerculesProvider

```tsx
import { HerculesProvider } from 'hercules-design-system'
import 'hercules-design-system/dist/style.css'

function App() {
  return (
    <HerculesProvider>
      {/* Your app content */}
    </HerculesProvider>
  )
}
```

### 2. Use the layout component

```tsx
import { HerculesLayout } from 'hercules-design-system'

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: <Home />, href: '/' },
  { id: 'monitoring', label: 'Monitoring', icon: <Activity />, href: '/monitoring' }
]

function App() {
  return (
    <HerculesLayout sidebarItems={sidebarItems}>
      <YourContent />
    </HerculesLayout>
  )
}
```

### 3. Add components

```tsx
import { 
  CyberpunkCard, 
  CyberpunkButton, 
  HolographicGauge,
  StatusIndicator 
} from 'hercules-design-system'

function Dashboard() {
  return (
    <div className="p-6">
      <CyberpunkCard variant="holographic">
        <div className="p-4">
          <h2 className="text-cyan-400 text-lg mb-4">System Status</h2>
          
          <div className="flex items-center gap-4 mb-4">
            <StatusIndicator status="operational" showPulse />
            <span>All systems operational</span>
          </div>
          
          <HolographicGauge
            value={87}
            max={100}
            label="Performance"
            color="cyber-blue"
            showScanline
          />
          
          <CyberpunkButton 
            variant="primary" 
            effect="energy-ripple"
            className="mt-4"
          >
            Initialize
          </CyberpunkButton>
        </div>
      </CyberpunkCard>
    </div>
  )
}
```

## Configuration Options

### Theme Configuration

```tsx
<HerculesProvider
  config={{
    theme: {
      primaryColor: 'cyber-blue',     // Main accent color
      accentColor: 'neon-green',      // Secondary accent
      backgroundVariant: 'matrix-rain', // Background effect
      glowIntensity: 'medium',        // Glow effect strength
      scanlineSpeed: 'normal'         // Animation speed
    },
    effects: {
      enableParticles: true,          // Floating particles
      enableMatrixRain: true,         // Digital rain effect
      enableGlowEffects: true,        // Component glow effects
      enable3DHover: true,            // 3D hover animations
      enableScanlines: true,          // Scanning line effects
      particleDensity: 'medium',      // Particle count
      matrixRainDensity: 'normal'     // Rain density
    }
  }}
>
```

### Available Colors

- `cyber-blue` - Electric cyan blue
- `electric-blue` - Bright electric blue  
- `neon-green` - Bright neon green
- `neon-orange` - Vibrant orange
- `cyber-purple` - Electric purple
- `cyber-red` - Bright red
- `cyber-pink` - Electric pink
- `matrix-green` - Matrix-style green
- `hologram-blue` - Soft holographic blue

### Component Variants

Most components support multiple variants:

```tsx
// Cards
<CyberpunkCard variant="default" />      // Standard styling
<CyberpunkCard variant="holographic" />  // Holographic effects
<CyberpunkCard variant="elevated" />     // Enhanced shadows
<CyberpunkCard variant="minimal" />      // Subtle styling

// Buttons
<CyberpunkButton variant="primary" />    // Main action button
<CyberpunkButton variant="secondary" />  // Secondary actions
<CyberpunkButton variant="warning" />    // Warning/caution
<CyberpunkButton variant="danger" />     // Destructive actions
<CyberpunkButton variant="ghost" />      // Minimal button

// Effects
<CyberpunkButton effect="energy-ripple" /> // Ripple on click
<CyberpunkButton effect="pulse" />         // Pulsing effect
<CyberpunkButton effect="glow" />          // Glow animation
```

## Next Steps

- Check out the [Component Reference](./components.md) for detailed component documentation
- Explore [Animation Guide](./animations.md) for custom animation options
- Review [Theme Guide](./theming.md) for advanced customization
- See [Integration Guide](./integration.md) for framework-specific setup