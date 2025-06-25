import { Card } from "@/components/ui/card";

export function SystemHealthMetrics() {
  const metrics = [
    { label: "CPU Usage", value: 45, unit: "%", color: "#00ff88", trend: "stable" },
    { label: "Memory", value: 68, unit: "%", color: "#ffaa00", trend: "up" },
    { label: "Network I/O", value: 23, unit: "Mbps", color: "#00ccff", trend: "down" },
    { label: "Storage", value: 34, unit: "%", color: "#00ff88", trend: "stable" }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return "↗";
      case "down": return "↘";
      default: return "→";
    }
  };

  return (
    <Card className="p-4 bg-slate-800/50 border-slate-700">
      <div className="mb-3">
        <h3 className="text-slate-200 font-semibold text-sm">System Health</h3>
        <p className="text-slate-400 text-xs">Infrastructure Monitoring</p>
      </div>
      
      <div className="space-y-3">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-300">{metric.label}</span>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-mono" style={{ color: metric.color }}>
                    {metric.value}{metric.unit}
                  </span>
                  <span className="text-xs" style={{ color: metric.color }}>
                    {getTrendIcon(metric.trend)}
                  </span>
                </div>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-1.5">
                <div 
                  className="h-1.5 rounded-full transition-all duration-500"
                  style={{ 
                    width: `${metric.value}%`,
                    backgroundColor: metric.color,
                    boxShadow: `0 0 4px ${metric.color}40`
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}