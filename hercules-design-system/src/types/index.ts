// Core configuration types
export interface HerculesConfig {
  theme: CyberpunkTheme
  effects: EffectSettings
  animations: AnimationSettings
  layout: LayoutSettings
}

export interface CyberpunkTheme {
  primaryColor: CyberColor
  accentColor: CyberColor
  backgroundVariant: BackgroundVariant
  glowIntensity: 'low' | 'medium' | 'high'
  scanlineSpeed: 'slow' | 'normal' | 'fast'
}

export interface EffectSettings {
  enableParticles: boolean
  enableMatrixRain: boolean
  enableGlowEffects: boolean
  enable3DHover: boolean
  enableScanlines: boolean
  particleDensity: 'low' | 'medium' | 'high'
  matrixRainDensity: 'sparse' | 'normal' | 'dense'
}

export interface AnimationSettings {
  globalSpeed: number
  easing: 'linear' | 'ease' | 'ease-in' | 'ease-out' | 'ease-in-out'
  enableReducedMotion: boolean
  hoverScale: number
  transitionDuration: number
}

export interface LayoutSettings {
  sidebarCollapsible: boolean
  sidebarDefaultState: 'collapsed' | 'expanded'
  gridSpacing: 'compact' | 'normal' | 'spacious'
  borderRadius: 'none' | 'small' | 'medium' | 'large'
}

export interface ParticleSettings {
  count: number
  speed: number
  size: number
  opacity: number
  color: string
  trail: boolean
}

// Color definitions
export type CyberColor = 
  | 'cyber-blue'
  | 'electric-blue'
  | 'neon-green'
  | 'neon-orange'
  | 'cyber-purple'
  | 'cyber-red'
  | 'cyber-pink'
  | 'matrix-green'
  | 'hologram-blue'

export type StatusColor = 
  | 'operational'
  | 'warning'
  | 'error'
  | 'offline'
  | 'maintenance'

export type BackgroundVariant = 
  | 'matrix-rain'
  | 'particle-field'
  | 'cyber-grid'
  | 'holographic'
  | 'minimal'

// Component prop types
export interface CyberpunkCardProps {
  variant?: 'default' | 'holographic' | 'elevated' | 'minimal'
  animation?: 'none' | 'float-3d' | 'pulse' | 'shimmer'
  glowColor?: CyberColor
  className?: string
  children: React.ReactNode
}

export interface CyberpunkButtonProps {
  variant?: 'primary' | 'secondary' | 'warning' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  effect?: 'none' | 'energy-ripple' | 'pulse' | 'glow'
  isLoading?: boolean
  disabled?: boolean
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

export interface HolographicGaugeProps {
  value: number
  max: number
  min?: number
  label?: string
  unit?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  color?: CyberColor
  showScanline?: boolean
  showPercentage?: boolean
  animated?: boolean
  className?: string
}

export interface NetworkNodeProps {
  id: string
  label: string
  x: number
  y: number
  status: StatusColor
  connections?: string[]
  data?: Record<string, any>
  size?: 'sm' | 'md' | 'lg'
  interactive?: boolean
  onClick?: (nodeId: string) => void
  onHover?: (nodeId: string) => void
}

export interface StatusIndicatorProps {
  status: StatusColor
  label?: string
  size?: 'sm' | 'md' | 'lg'
  showPulse?: boolean
  showLabel?: boolean
  className?: string
}

// Animation keyframe types
export type AnimationKeyframe = 
  | 'float-3d'
  | 'matrix-rain'
  | 'data-flow'
  | 'energy-ripple'
  | 'holographic-shimmer'
  | 'cyber-scan'
  | 'particle-drift'
  | 'grid-float'

// Layout types
export interface SidebarItem {
  id: string
  label: string
  icon: React.ReactNode
  href: string
  badge?: string | number
  children?: SidebarItem[]
}

export interface BreadcrumbItem {
  label: string
  href?: string
}

// Visualization types
export interface ChartDataPoint {
  x: number | string
  y: number
  label?: string
  color?: string
}

export interface ChartConfig {
  type: 'line' | 'area' | 'bar' | 'donut' | 'gauge' | 'sparkline'
  data: ChartDataPoint[]
  theme: 'cyberpunk' | 'minimal' | 'holographic'
  animateOnLoad?: boolean
  interactive?: boolean
  showGrid?: boolean
  showLegend?: boolean
}

// Event types
export interface NodeClickEvent {
  nodeId: string
  data: Record<string, any>
  position: { x: number; y: number }
}

export interface GaugeChangeEvent {
  value: number
  percentage: number
  label?: string
}

// Hook return types
export interface UseHerculesThemeReturn {
  theme: CyberpunkTheme
  setTheme: (theme: Partial<CyberpunkTheme>) => void
  resetTheme: () => void
  isDarkMode: boolean
  toggleDarkMode: () => void
}

export interface UseParticleSystemReturn {
  particles: Particle[]
  addParticle: (particle: Partial<Particle>) => void
  removeParticle: (id: string) => void
  clearParticles: () => void
  updateSettings: (settings: Partial<ParticleSettings>) => void
}

export interface Particle {
  id: string
  x: number
  y: number
  vx: number
  vy: number
  size: number
  opacity: number
  color: string
  life: number
  maxLife: number
}

// Context types
export interface HerculesContextValue {
  config: HerculesConfig
  updateConfig: (config: Partial<HerculesConfig>) => void
  theme: CyberpunkTheme
  effects: EffectSettings
  animations: AnimationSettings
}