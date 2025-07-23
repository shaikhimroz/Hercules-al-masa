import React from 'react'
import { Home, Activity, Zap, Settings, Database } from 'lucide-react'
import {
  HerculesLayout,
  HerculesProvider,
  CyberpunkCard,
  CyberpunkButton,
  HolographicGauge,
  KPICard,
  NetworkNode,
  StatusIndicator,
  DataVisualization
} from '../src'

const sampleData = [
  { x: 0, y: 45 },
  { x: 1, y: 52 },
  { x: 2, y: 48 },
  { x: 3, y: 61 },
  { x: 4, y: 55 },
  { x: 5, y: 67 },
  { x: 6, y: 43 },
  { x: 7, y: 58 }
]

const sidebarItems = [
  { id: 'home', label: 'Dashboard', icon: <Home size={18} />, href: '/', badge: '3' },
  { id: 'monitoring', label: 'Monitoring', icon: <Activity size={18} />, href: '/monitoring' },
  { id: 'energy', label: 'Energy', icon: <Zap size={18} />, href: '/energy', badge: 'NEW' },
  { id: 'data', label: 'Data Analytics', icon: <Database size={18} />, href: '/data' },
  { id: 'settings', label: 'Settings', icon: <Settings size={18} />, href: '/settings' }
]

function ExampleDashboard() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-cyan-400 mb-2">Hercules Design System Demo</h1>
          <p className="text-slate-400">Cyberpunk-inspired industrial monitoring interface components</p>
        </div>
        <div className="flex gap-3">
          <StatusIndicator status="operational" showPulse />
          <StatusIndicator status="warning" />
          <StatusIndicator status="offline" />
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="System Performance"
          value={94.7}
          unit="%"
          trend="up"
          trendValue={2.3}
          status="operational"
          icon={<Activity size={20} />}
          variant="detailed"
        />
        <KPICard
          title="Energy Consumption"
          value={1247}
          unit="kWh"
          trend="down"
          trendValue={5.2}
          status="operational"
          icon={<Zap size={20} />}
          variant="detailed"
        />
        <KPICard
          title="Temperature"
          value={72.3}
          unit="°F"
          trend="stable"
          trendValue={0.1}
          status="warning"
          icon={<Database size={20} />}
          variant="detailed"
        />
        <KPICard
          title="Uptime"
          value={99.8}
          unit="%"
          trend="up"
          trendValue={0.2}
          status="operational"
          icon={<Settings size={20} />}
          variant="detailed"
        />
      </div>

      {/* Gauge and Chart Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CyberpunkCard variant="holographic" animation="float-3d">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">System Metrics</h3>
            <div className="flex justify-around">
              <HolographicGauge
                value={87}
                max={100}
                label="CPU Usage"
                size="lg"
                color="cyber-blue"
                showScanline
              />
              <HolographicGauge
                value={62}
                max={100}
                label="Memory"
                size="lg"
                color="neon-green"
                showScanline
              />
              <HolographicGauge
                value={34}
                max={100}
                label="Network"
                size="lg"
                color="neon-orange"
                showScanline
              />
            </div>
          </div>
        </CyberpunkCard>

        <CyberpunkCard variant="elevated" animation="shimmer">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-cyan-400 mb-4">Performance Trends</h3>
            <div className="h-48">
              <DataVisualization
                type="line"
                data={sampleData}
                theme="cyberpunk"
                animateOnLoad
                showGrid
              />
            </div>
          </div>
        </CyberpunkCard>
      </div>

      {/* Network Topology */}
      <CyberpunkCard variant="holographic">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-cyan-400 mb-4">Network Topology</h3>
          <div className="relative h-64 bg-slate-950/50 rounded-lg overflow-hidden">
            <NetworkNode
              id="node1"
              label="Gateway"
              x={20}
              y={30}
              status="operational"
              size="lg"
            />
            <NetworkNode
              id="node2"
              label="Server A"
              x={50}
              y={20}
              status="operational"
              size="md"
            />
            <NetworkNode
              id="node3"
              label="Server B"
              x={80}
              y={40}
              status="warning"
              size="md"
            />
            <NetworkNode
              id="node4"
              label="Sensor 1"
              x={30}
              y={70}
              status="operational"
              size="sm"
            />
            <NetworkNode
              id="node5"
              label="Sensor 2"
              x={70}
              y={80}
              status="offline"
              size="sm"
            />
          </div>
        </div>
      </CyberpunkCard>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center">
        <CyberpunkButton variant="primary" size="lg" effect="energy-ripple">
          Initialize System
        </CyberpunkButton>
        <CyberpunkButton variant="warning" size="lg" effect="pulse">
          Emergency Stop
        </CyberpunkButton>
        <CyberpunkButton variant="secondary" size="lg" effect="glow">
          Diagnostics
        </CyberpunkButton>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <HerculesProvider
      config={{
        theme: {
          primaryColor: 'cyber-blue',
          accentColor: 'neon-green',
          backgroundVariant: 'matrix-rain',
          glowIntensity: 'medium',
          scanlineSpeed: 'normal'
        },
        effects: {
          enableParticles: true,
          enableMatrixRain: true,
          enableGlowEffects: true,
          enable3DHover: true,
          enableScanlines: true,
          particleDensity: 'medium',
          matrixRainDensity: 'normal'
        }
      }}
    >
      <HerculesLayout
        sidebarItems={sidebarItems}
        backgroundVariant="matrix-rain"
      >
        <ExampleDashboard />
      </HerculesLayout>
    </HerculesProvider>
  )
}