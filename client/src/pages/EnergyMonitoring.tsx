import { useEffect, useRef } from "react";
import { useRoute } from "wouter";
import { Chart, registerables } from "chart.js";
import { mockFacilities } from "@/lib/mockData";
import { chartColors } from "@/lib/chartUtils";

Chart.register(...registerables);

export default function EnergyMonitoring() {
  const [, params] = useRoute("/facility/:id/energy");
  const facilityId = params?.id ? parseInt(params.id) : 1;
  const facility = mockFacilities.find(f => f.id === facilityId) || mockFacilities[0];
  
  const energyCanvasRef = useRef<HTMLCanvasElement>(null);
  const powerCanvasRef = useRef<HTMLCanvasElement>(null);
  const chartRefs = useRef<Chart[]>([]);

  const energyData = {
    currentKwhPerM3: 2.4,
    benchmarkKwhPerM3: 2.1,
    totalConsumption: 2847,
    peakDemand: 156,
    powerFactor: 0.92,
    generatorFuel: 78,
    powerQuality: 97.8
  };

  const unitBreakdown = [
    { unit: "High Pressure Pumps", consumption: 45, percentage: 42 },
    { unit: "Feed Pumps", consumption: 18, percentage: 17 },
    { unit: "RO System", consumption: 22, percentage: 21 },
    { unit: "Lighting & HVAC", consumption: 12, percentage: 11 },
    { unit: "Control Systems", consumption: 10, percentage: 9 }
  ];

  useEffect(() => {
    // Energy Consumption Chart
    if (energyCanvasRef.current) {
      const ctx = energyCanvasRef.current.getContext('2d');
      if (ctx) {
        const energyChart = new Chart(ctx, {
          type: 'line',
          data: {
            labels: Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`),
            datasets: [{
              label: 'Energy Consumption',
              data: Array.from({ length: 24 }, () => Math.random() * 50 + 100),
              borderColor: chartColors.cyberBlue,
              backgroundColor: `${chartColors.cyberBlue}20`,
              tension: 0.4,
              fill: true,
              pointRadius: 2,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              x: { 
                grid: { color: 'rgba(0, 255, 255, 0.1)' },
                ticks: { color: '#ffffff', font: { family: 'monospace', size: 10 } }
              },
              y: { 
                grid: { color: 'rgba(0, 255, 255, 0.1)' },
                ticks: { color: '#ffffff', font: { family: 'monospace', size: 10 } }
              },
            },
          },
        });
        chartRefs.current.push(energyChart);
      }
    }

    // Power Breakdown Chart
    if (powerCanvasRef.current) {
      const ctx = powerCanvasRef.current.getContext('2d');
      if (ctx) {
        const powerChart = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: unitBreakdown.map(u => u.unit),
            datasets: [{
              data: unitBreakdown.map(u => u.consumption),
              backgroundColor: [
                chartColors.cyberBlue,
                chartColors.neonGreen,
                chartColors.neonAmber,
                chartColors.cyberPurple,
                chartColors.neonOrange,
              ],
              borderColor: 'rgba(0, 20, 40, 0.8)',
              borderWidth: 2,
            }],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  font: { family: 'monospace', size: 9 },
                  color: '#ffffff',
                  usePointStyle: true,
                },
              },
            },
            cutout: '60%',
          },
        });
        chartRefs.current.push(powerChart);
      }
    }

    return () => {
      chartRefs.current.forEach(chart => chart.destroy());
      chartRefs.current = [];
    };
  }, []);

  return (
    <div className="h-screen overflow-hidden p-4">
      {/* Header */}
      <div className="cyberpunk-card rounded-lg p-4 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl text-[hsl(180,100%,50%)] font-mono text-glow">
              Energy & Utility Monitoring - {facility.name}
            </h1>
            <div className="text-sm text-gray-400 font-mono">
              Real-time Energy Analytics | Cost Optimization Dashboard
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-sm text-gray-400 font-mono">Current Efficiency</div>
              <div className={`text-lg font-mono text-glow ${
                energyData.currentKwhPerM3 <= energyData.benchmarkKwhPerM3 ? 'text-[hsl(158,100%,50%)]' : 'text-[hsl(45,100%,50%)]'
              }`}>
                {energyData.currentKwhPerM3} kWh/m³
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 grid-rows-6 gap-4 h-5/6">
        {/* Energy Consumption Trends */}
        <div className="col-span-8 row-span-3 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            24-HOUR ENERGY CONSUMPTION PROFILE
          </div>
          <div className="h-full">
            <canvas ref={energyCanvasRef} />
          </div>
        </div>

        {/* Key Energy Metrics */}
        <div className="col-span-4 row-span-3 grid grid-rows-3 gap-4">
          {/* Energy Efficiency */}
          <div className="cyberpunk-card rounded-lg p-4">
            <div className="text-sm text-[hsl(180,100%,50%)] mb-3 font-mono text-glow">
              ENERGY EFFICIENCY
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Current</span>
                <span className="text-sm font-mono text-[hsl(45,100%,50%)] text-glow">
                  {energyData.currentKwhPerM3} kWh/m³
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Benchmark</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  {energyData.benchmarkKwhPerM3} kWh/m³
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Variance</span>
                <span className="text-sm font-mono text-[hsl(45,100%,50%)] text-glow">
                  +{((energyData.currentKwhPerM3 / energyData.benchmarkKwhPerM3 - 1) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>

          {/* Power Quality */}
          <div className="cyberpunk-card rounded-lg p-4">
            <div className="text-sm text-[hsl(180,100%,50%)] mb-3 font-mono text-glow">
              POWER QUALITY
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Power Factor</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  {energyData.powerFactor}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">THD Voltage</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  2.1%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">THD Current</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  3.8%
                </span>
              </div>
            </div>
          </div>

          {/* Generator Status */}
          <div className="cyberpunk-card rounded-lg p-4">
            <div className="text-sm text-[hsl(180,100%,50%)] mb-3 font-mono text-glow">
              BACKUP GENERATOR
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Status</span>
                <span className="text-sm font-mono text-[hsl(45,100%,50%)] text-glow">
                  STANDBY
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Fuel Level</span>
                <span className="text-sm font-mono text-[hsl(158,100%,50%)] text-glow">
                  {energyData.generatorFuel}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono text-gray-300">Runtime (MTD)</span>
                <span className="text-sm font-mono text-[hsl(180,100%,50%)] text-glow">
                  4.2 hrs
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Power Breakdown by Unit */}
        <div className="col-span-6 row-span-3 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            POWER BREAKDOWN BY UNIT
          </div>
          <div className="grid grid-cols-2 gap-4 h-full">
            <div className="h-full">
              <canvas ref={powerCanvasRef} />
            </div>
            <div className="space-y-2">
              {unitBreakdown.map((unit, index) => (
                <div key={unit.unit} className="holographic rounded p-2">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-mono text-white">{unit.unit}</span>
                    <span className="text-xs font-mono text-[hsl(180,100%,50%)]">{unit.percentage}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-gray-400">{unit.consumption} kW</span>
                    <div className="w-12 h-1 bg-gray-700 rounded overflow-hidden">
                      <div 
                        className="h-full rounded animate-glow-pulse"
                        style={{ 
                          width: `${unit.percentage}%`,
                          backgroundColor: [
                            chartColors.cyberBlue,
                            chartColors.neonGreen,
                            chartColors.neonAmber,
                            chartColors.cyberPurple,
                            chartColors.neonOrange,
                          ][index % 5],
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cost Analysis */}
        <div className="col-span-6 row-span-3 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            ENERGY COST ANALYSIS
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="holographic rounded p-3">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-1">Daily Cost</div>
                <div className="text-lg text-[hsl(45,100%,50%)] font-mono text-glow">$342.50</div>
                <div className="text-xs text-gray-400 font-mono">vs $298.40 target</div>
              </div>
              <div className="holographic rounded p-3">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-1">Monthly Projected</div>
                <div className="text-lg text-[hsl(180,100%,50%)] font-mono text-glow">$10,275</div>
                <div className="text-xs text-gray-400 font-mono">vs $9,250 budget</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="holographic rounded p-3">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-1">Peak Demand</div>
                <div className="text-lg text-[hsl(45,100%,50%)] font-mono text-glow">{energyData.peakDemand} kW</div>
                <div className="text-xs text-gray-400 font-mono">at 14:30 today</div>
              </div>
              <div className="holographic rounded p-3">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-1">Savings Opportunity</div>
                <div className="text-lg text-[hsl(158,100%,50%)] font-mono text-glow">$127/day</div>
                <div className="text-xs text-gray-400 font-mono">optimize pumping</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}