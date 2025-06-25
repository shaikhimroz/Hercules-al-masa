import { useEffect, useRef } from "react";
import { useRoute } from "wouter";
import { Chart, registerables } from "chart.js";
import { mockFacilities } from "@/lib/mockData";
import { chartColors } from "@/lib/chartUtils";

Chart.register(...registerables);

export default function WaterQuality() {
  const [, params] = useRoute("/facility/:id/quality");
  const facilityId = params?.id ? parseInt(params.id) : 1;
  const facility = mockFacilities.find(f => f.id === facilityId) || mockFacilities[0];

  const qualityMetrics = [
    { parameter: "pH", current: 7.2, target: 7.0, min: 6.5, max: 8.5, unit: "pH", status: "optimal" },
    { parameter: "Turbidity", current: 0.3, target: 0.2, min: 0, max: 1.0, unit: "NTU", status: "optimal" },
    { parameter: "TDS", current: 156, target: 150, min: 50, max: 300, unit: "mg/L", status: "optimal" },
    { parameter: "Chlorine", current: 0.8, target: 1.0, min: 0.2, max: 2.0, unit: "mg/L", status: "warning" },
    { parameter: "Hardness", current: 120, target: 100, min: 60, max: 180, unit: "mg/L", status: "warning" },
    { parameter: "Iron", current: 0.05, target: 0.02, min: 0, max: 0.3, unit: "mg/L", status: "optimal" },
    { parameter: "Alkalinity", current: 95, target: 100, min: 80, max: 120, unit: "mg/L", status: "optimal" },
    { parameter: "Conductivity", current: 245, target: 250, min: 100, max: 400, unit: "μS/cm", status: "optimal" }
  ];

  const complianceData = {
    daily: 97.2,
    weekly: 96.8,
    monthly: 97.5,
    violations: 2,
    lastReport: "2025-06-24"
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "optimal": return "hsl(158, 100%, 50%)";
      case "warning": return "hsl(45, 100%, 50%)";
      case "critical": return "hsl(0, 100%, 60%)";
      default: return "hsl(180, 100%, 50%)";
    }
  };

  return (
    <div className="h-screen overflow-hidden p-4">
      {/* Header */}
      <div className="cyberpunk-card rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl text-[hsl(180,100%,50%)] font-mono text-glow">
              Water Quality & Compliance - {facility.name}
            </h1>
            <div className="text-sm text-gray-400 font-mono">
              Real-time Quality Monitoring | Last Lab Report: {complianceData.lastReport}
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-sm text-gray-400 font-mono">Compliance</div>
              <div className="text-lg text-[hsl(158,100%,50%)] font-mono text-glow">
                {complianceData.daily}%
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 grid-rows-6 gap-4 h-5/6">
        {/* Real-time Quality Parameters */}
        <div className="col-span-8 row-span-4 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            REAL-TIME QUALITY PARAMETERS
          </div>
          <div className="grid grid-cols-4 gap-4 h-full">
            {qualityMetrics.map((metric, index) => (
              <div key={metric.parameter} className="holographic rounded-lg p-3 flex flex-col justify-between">
                <div className="text-center">
                  <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-1">
                    {metric.parameter.toUpperCase()}
                  </div>
                  <div 
                    className="text-2xl font-bold font-mono text-glow mb-1"
                    style={{ color: getStatusColor(metric.status) }}
                  >
                    {metric.current}
                  </div>
                  <div className="text-xs text-gray-400 font-mono mb-2">
                    {metric.unit}
                  </div>
                </div>
                
                {/* Range Indicator */}
                <div className="relative">
                  <div className="w-full h-2 bg-gray-700 rounded-full">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${((metric.current - metric.min) / (metric.max - metric.min)) * 100}%`,
                        backgroundColor: getStatusColor(metric.status),
                        boxShadow: `0 0 6px ${getStatusColor(metric.status)}`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-xs font-mono text-gray-500 mt-1">
                    <span>{metric.min}</span>
                    <span>{metric.max}</span>
                  </div>
                </div>
                
                {/* Status */}
                <div className="text-center mt-2">
                  <div 
                    className="text-xs font-mono font-bold"
                    style={{ color: getStatusColor(metric.status) }}
                  >
                    {metric.status.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compliance Dashboard */}
        <div className="col-span-4 row-span-4 grid grid-rows-2 gap-4">
          {/* Compliance Metrics */}
          <div className="cyberpunk-card rounded-lg p-4">
            <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
              REGULATORY COMPLIANCE
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Daily Compliance</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  {complianceData.daily}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Weekly Average</span>
                <span className="text-sm font-mono text-[hsl(180,100%,50%)] text-glow">
                  {complianceData.weekly}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Monthly Average</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  {complianceData.monthly}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Violations (30d)</span>
                <span className="text-sm font-mono text-[hsl(45,100%,50%)] text-glow">
                  {complianceData.violations}
                </span>
              </div>
            </div>
          </div>

          {/* Quality Trends */}
          <div className="cyberpunk-card rounded-lg p-4">
            <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
              QUALITY TRENDS (24H)
            </div>
            <div className="space-y-2">
              {['pH', 'Turbidity', 'TDS', 'Chlorine'].map((param) => (
                <div key={param} className="flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-300">{param}</span>
                  <div className="w-16 h-4 bg-gray-700 rounded overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[hsl(158,100%,50%)] to-[hsl(180,100%,50%)] animate-glow-pulse" />
                  </div>
                  <span className="text-xs font-mono text-[hsl(158,100%,50%)]">↗ 2.3%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lab vs Inline Comparison */}
        <div className="col-span-6 row-span-2 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            LAB vs INLINE SENSOR COMPARISON
          </div>
          <div className="grid grid-cols-3 gap-4">
            {['pH', 'Turbidity', 'TDS'].map((param) => (
              <div key={param} className="holographic rounded p-3">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-2 text-center">
                  {param.toUpperCase()}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs font-mono text-gray-300">Lab</span>
                    <span className="text-xs font-mono text-[hsl(158,100%,50%)]">7.1</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs font-mono text-gray-300">Inline</span>
                    <span className="text-xs font-mono text-[hsl(180,100%,50%)]">7.2</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs font-mono text-gray-300">Variance</span>
                    <span className="text-xs font-mono text-[hsl(45,100%,50%)]">±1.4%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Report Generation */}
        <div className="col-span-6 row-span-2 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            AUTO-GENERATED REPORTS
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <button className="w-full cyberpunk-card rounded p-2 text-left hover:scale-102 transition-all">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono">Daily Quality Report</div>
                <div className="text-xs text-gray-400 font-mono">Last: 06:00 Today</div>
              </button>
              <button className="w-full cyberpunk-card rounded p-2 text-left hover:scale-102 transition-all">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono">Weekly Compliance</div>
                <div className="text-xs text-gray-400 font-mono">Last: Monday</div>
              </button>
            </div>
            <div className="space-y-2">
              <button className="w-full cyberpunk-card rounded p-2 text-left hover:scale-102 transition-all">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono">Monthly Analysis</div>
                <div className="text-xs text-gray-400 font-mono">Due: June 30</div>
              </button>
              <button className="w-full cyberpunk-card rounded p-2 text-left hover:scale-102 transition-all">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono">Regulatory Submit</div>
                <div className="text-xs text-gray-400 font-mono">Next: July 1</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}