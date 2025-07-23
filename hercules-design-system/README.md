# Hercules Design System v2.0

A comprehensive, reusable UI/UX framework extracted from the Hercules Water Monitoring System, featuring cyberpunk-inspired industrial design with advanced 3D effects, holographic animations, and professional enterprise aesthetics.

## 🎨 Design Philosophy

The Hercules Design System embodies a **futuristic cyberpunk-inspired industrial monitoring interface** with these core principles:

### Visual Identity
- **Dark cyberpunk theme** with neon accents and holographic effects
- **Industrial monitoring aesthetic** suitable for enterprise dashboards
- **3D depth and dimensionality** throughout all components
- **Professional yet futuristic** appearance balancing usability with visual impact
- **High contrast** dark backgrounds with bright accent colors

## 🚀 Quick Start

### Installation
```bash
npm create hercules-app@latest my-app
cd my-app
npm install
npm run dev
```

### Or use as a template
```bash
git clone https://github.com/hercules-ui/design-system.git
cd design-system
npm install
npm run dev
```

## 📦 Core Components

### Layout Components
- **HerculesLayout**: Main application layout with animated background effects
- **CyberpunkSidebar**: Collapsible navigation with holographic hover effects
- **PageContainer**: Responsive page wrapper with grid patterns

### Data Display
- **CyberpunkCard**: Enhanced cards with 3D hover animations and glow effects
- **HolographicGauge**: Circular and linear gauge components with scanning animations
- **DataVisualization**: Charts and graphs with cyberpunk styling
- **StatusIndicators**: Color-coded status systems with pulse animations

### Interactive Elements
- **CyberpunkButton**: Styled buttons with energy ripple effects
- **HolographicForm**: Form components with scanning line effects
- **MatrixInput**: Input fields with matrix-style animations
- **NetworkNode**: Interactive node components for network visualizations

### Effects & Animations
- **ParticleSystem**: Floating particles background (50+ animated elements)
- **MatrixRain**: Digital rain effect with customizable density
- **ScanningLines**: Holographic scanning animations
- **EnergyRipples**: Interactive hover effects with energy dispersal
- **GridPatterns**: Animated cyber grid backgrounds

## 🎯 Key Features

### Animation System
- **20+ custom keyframes** for particle effects and transitions
- **Smooth 200-300ms transitions** for professional feel
- **3D hover animations** with scaling and perspective transforms
- **Holographic shimmer effects** with gradient overlays

### Color System
```css
/* Primary Cyberpunk Palette */
--cyber-blue: hsl(180, 100%, 50%)
--electric-blue: hsl(212, 100%, 50%)
--neon-green: hsl(158, 100%, 50%)
--neon-orange: hsl(20, 100%, 50%)
--cyber-purple: hsl(270, 100%, 50%)

/* Status Colors */
--status-operational: #00ff88
--status-warning: #ffaa00
--status-error: #ff4444
--status-offline: #666666
```

### Typography
- **Primary**: Inter (clean, modern sans-serif)
- **Monospace**: `font-mono` for technical data and metrics
- **Display**: Large headings with subtle letter spacing

## 🔧 Usage Examples

### Basic Layout
```tsx
import { HerculesLayout, CyberpunkCard } from 'hercules-design-system'

function App() {
  return (
    <HerculesLayout>
      <CyberpunkCard className="kpi-card-3d">
        <h2>System Status</h2>
        <p>All systems operational</p>
      </CyberpunkCard>
    </HerculesLayout>
  )
}
```

### Interactive Gauges
```tsx
import { HolographicGauge } from 'hercules-design-system'

<HolographicGauge
  value={75}
  max={100}
  label="Efficiency"
  color="cyber-blue"
  showScanline={true}
/>
```

### Data Visualization
```tsx
import { DataVisualization } from 'hercules-design-system'

<DataVisualization
  type="line"
  data={timeSeriesData}
  theme="cyberpunk"
  animateOnLoad={true}
/>
```

## 🎨 Customization

### Theme Configuration
```tsx
// hercules.config.ts
export default {
  theme: {
    primaryColor: 'cyber-blue',
    accentColor: 'neon-green',
    backgroundEffect: 'matrix-rain',
    particleDensity: 'medium',
    animationSpeed: 'normal'
  },
  effects: {
    enableParticles: true,
    enableMatrixRain: true,
    enableGlowEffects: true,
    enable3DHover: true
  }
}
```

### Component Variants
```tsx
// Button variants
<CyberpunkButton variant="primary" effect="energy-ripple">
  Launch System
</CyberpunkButton>

<CyberpunkButton variant="warning" effect="pulse">
  Alert
</CyberpunkButton>

// Card variants
<CyberpunkCard variant="holographic" animation="float-3d">
  Content
</CyberpunkCard>
```

## 📱 Responsive Design

The design system is fully responsive with:
- **Mobile-first approach** with cyberpunk aesthetics maintained
- **Touch-friendly interactions** with enhanced visual feedback
- **Adaptive layouts** that scale from mobile to ultrawide displays
- **Optimized animations** for different screen sizes

## 🔌 Integration

### With Existing Projects
```bash
npm install hercules-design-system
```

```tsx
import 'hercules-design-system/styles'
import { HerculesProvider } from 'hercules-design-system'

function App() {
  return (
    <HerculesProvider config={herculesConfig}>
      {/* Your app content */}
    </HerculesProvider>
  )
}
```

### Standalone Usage
The design system can be used as a complete template for new applications or integrated component-by-component into existing projects.

## 🛠️ Development

### Prerequisites
- Node.js 18+
- React 18+
- TypeScript 5+

### Required Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "tailwindcss": "^3.3.0",
    "framer-motion": "^10.16.0",
    "lucide-react": "^0.294.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0"
  }
}
```

### Build Commands
```bash
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview build
npm run storybook    # Component documentation
```

## 📖 Documentation

- **[Component Library](./docs/components.md)** - Complete component reference
- **[Animation Guide](./docs/animations.md)** - Custom animation documentation
- **[Theme Guide](./docs/theming.md)** - Customization and theming
- **[Integration Guide](./docs/integration.md)** - Setup and integration instructions

## 🤝 Best Practices

1. **Consistent Aesthetics**: Always use the predefined color palette and animation timings
2. **Performance**: Optimize animations for 60fps performance
3. **Accessibility**: Maintain contrast ratios and provide motion reduction options
4. **Modularity**: Build components that can work independently
5. **Responsiveness**: Test across all device sizes

## 🎯 Use Cases

Perfect for building:
- **Industrial Monitoring Dashboards**
- **IoT Control Interfaces**
- **Network Operations Centers**
- **Scientific Data Visualization**
- **Gaming Administration Panels**
- **Futuristic Web Applications**

## 📄 License

MIT License - Free for commercial and personal use.

## 🔗 Links

- [GitHub Repository](https://github.com/hercules-ui/design-system)
- [Live Demo](https://hercules-design-system.demo)
- [Component Storybook](https://storybook.hercules-ui.com)
- [Community Discord](https://discord.gg/hercules-ui)

---

Built with ❤️ for the future of interface design.