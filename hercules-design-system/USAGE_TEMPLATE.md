# Hercules Design System - Usage Template

This template shows you how to extract and use the Hercules design system as a reusable foundation for building other modules in your application ecosystem.

## 🎯 Concept: The "Body and Clothes" Approach

Think of this design system as:
- **The Body**: Core UI/UX patterns, animations, and visual language
- **The Clothes**: Specific business logic, data models, and backend integrations

By separating these concerns, you can rapidly build new Hercules modules that share the same professional cyberpunk aesthetic while focusing on unique functionality.

## 📦 What's Included

### Core Design Elements
- **Color System**: Cyberpunk palette with status indicators
- **Typography**: Monospace technical fonts with hierarchical sizing
- **Animation Library**: 20+ custom keyframes for industrial aesthetics
- **Component Library**: Pre-built UI components with consistent styling
- **Layout System**: Responsive grid and container patterns
- **Effect System**: Particle systems, matrix rain, scanning lines, holograms

### Reusable Components
- `HerculesLayout` - Main application layout with animated backgrounds
- `CyberpunkSidebar` - Collapsible navigation with holographic effects
- `CyberpunkCard` - Enhanced cards with 3D hover animations
- `HolographicGauge` - Circular gauges with scanning animations
- `NetworkNode` - Interactive network topology components
- `StatusIndicator` - Color-coded status systems with pulse effects
- `DataVisualization` - Charts with cyberpunk styling

## 🚀 How to Use This Template

### Step 1: Clone the Design System
```bash
# Copy the hercules-design-system folder to your new project
cp -r hercules-design-system/ ../my-new-hercules-module/
cd ../my-new-hercules-module/
```

### Step 2: Customize for Your Module
```bash
# Update package.json for your specific module
vim package.json
# Change name, description, version, etc.

# Update the README
vim README.md
# Describe your specific module's purpose
```

### Step 3: Remove Unnecessary Components
Keep only the components you need for your module:

```bash
# Example: For a simple monitoring module, you might only need:
src/
├── components/
│   ├── layout/
│   │   ├── HerculesLayout.tsx      # ✅ Keep
│   │   └── PageContainer.tsx       # ✅ Keep  
│   ├── ui/
│   │   ├── CyberpunkCard.tsx       # ✅ Keep
│   │   ├── CyberpunkButton.tsx     # ✅ Keep
│   │   └── StatusIndicator.tsx     # ✅ Keep
│   ├── visualization/
│   │   └── KPICard.tsx             # ✅ Keep for metrics
│   └── effects/
│       ├── MatrixRain.tsx          # ✅ Keep for background
│       └── CyberGrid.tsx           # ✅ Keep for background
```

### Step 4: Add Your Business Logic
Create your module-specific components:

```typescript
// src/components/business/
├── WaterQualityMonitor.tsx    # Your specific functionality
├── ChemicalDosingControl.tsx  # Your specific functionality
├── AlertsManager.tsx          # Your specific functionality
└── ProcessFlowDiagram.tsx     # Your specific functionality
```

### Step 5: Configure Your Theme
Customize colors and effects for your module's purpose:

```tsx
// src/config/theme.ts
export const moduleTheme = {
  theme: {
    primaryColor: 'neon-green',      // Different from main Hercules
    accentColor: 'cyber-purple',     // Unique to this module
    backgroundVariant: 'cyber-grid', // Less intensive for focus
    glowIntensity: 'low',           // Subtle for work environments
    scanlineSpeed: 'slow'           // Professional pace
  },
  effects: {
    enableParticles: false,         // Minimize distractions
    enableMatrixRain: true,         // Keep signature effect
    particleDensity: 'low'          // Reduced density
  }
}
```

## 🎨 Example: Building a "Hercules Energy Management" Module

### Directory Structure
```
hercules-energy-management/
├── src/
│   ├── components/
│   │   ├── layout/              # From design system
│   │   ├── ui/                  # From design system  
│   │   ├── energy/              # Module-specific
│   │   │   ├── PowerGrid.tsx
│   │   │   ├── ConsumptionChart.tsx
│   │   │   └── EfficiencyGauge.tsx
│   │   └── effects/             # Minimal from design system
│   ├── hooks/
│   │   ├── useHerculesTheme.ts  # From design system
│   │   └── useEnergyData.ts     # Module-specific
│   ├── services/
│   │   └── energyApi.ts         # Module-specific
│   └── types/
│       ├── design.ts            # From design system
│       └── energy.ts            # Module-specific
```

### Sample Implementation
```tsx
// src/pages/EnergyDashboard.tsx
import { 
  HerculesLayout, 
  CyberpunkCard, 
  HolographicGauge 
} from '../components'
import { PowerGrid, ConsumptionChart } from '../components/energy'
import { useEnergyData } from '../hooks/useEnergyData'

export function EnergyDashboard() {
  const { powerData, consumption, efficiency } = useEnergyData()
  
  return (
    <HerculesLayout backgroundVariant="cyber-grid">
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-bold text-cyan-400">
          Hercules Energy Management
        </h1>
        
        <div className="grid grid-cols-3 gap-6">
          <CyberpunkCard variant="holographic">
            <PowerGrid data={powerData} />
          </CyberpunkCard>
          
          <CyberpunkCard variant="elevated">
            <ConsumptionChart data={consumption} />
          </CyberpunkCard>
          
          <div className="space-y-4">
            <HolographicGauge
              value={efficiency.solar}
              max={100}
              label="Solar Efficiency"
              color="neon-green"
            />
            <HolographicGauge
              value={efficiency.grid}
              max={100}
              label="Grid Efficiency"
              color="cyber-blue"
            />
          </div>
        </div>
      </div>
    </HerculesLayout>
  )
}
```

## 🔄 Benefits of This Approach

### ✅ Consistency
- All Hercules modules share the same visual language
- Users feel familiar across different parts of the system
- Professional, cohesive brand experience

### ✅ Speed
- Skip UI/UX design phase - focus on functionality
- Pre-built animations and effects
- Proven responsive layouts

### ✅ Maintainability  
- Update design system once, benefits all modules
- Consistent component APIs
- Shared animation and theming system

### ✅ Modularity
- Each module can be developed independently
- Easy to add/remove modules from the ecosystem
- Clear separation of concerns

## 📋 Module Development Checklist

- [ ] Clone design system template
- [ ] Remove unused components
- [ ] Customize theme for module purpose
- [ ] Create module-specific types
- [ ] Implement business logic components
- [ ] Configure module-specific routing
- [ ] Add module-specific API integrations
- [ ] Test responsive behavior
- [ ] Document module-specific features
- [ ] Configure deployment pipeline

## 🛠️ Advanced Customization

### Custom Components
When building module-specific components, extend the design system patterns:

```tsx
// Follow the established patterns
export function CustomEnergyWidget({ data }: Props) {
  return (
    <CyberpunkCard variant="holographic" animation="float-3d">
      <div className="p-4">
        {/* Your content with consistent styling */}
        <h3 className="text-cyan-400 font-semibold mb-2">Energy Flow</h3>
        <div className="text-slate-300">
          {/* Custom visualization using design system colors */}
        </div>
      </div>
    </CyberpunkCard>
  )
}
```

### Animation Consistency
Use the built-in animation classes:

```tsx
<div className="kpi-card-3d chart-3d-hover">
  {/* Will automatically get proper hover effects */}
</div>
```

### Color System
Always use design system colors:

```css
/* Use CSS variables from the design system */
.custom-element {
  color: var(--cyber-blue);
  border-color: var(--neon-green);
  background: var(--space-dark);
}
```

This approach lets you build an entire ecosystem of Hercules modules that feel like one unified, professional industrial monitoring platform while allowing each module to focus on its specific purpose and functionality.