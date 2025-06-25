import { Card } from "@/components/ui/card";

export function QualityMetrics() {
  const metrics = [
    { 
      label: "pH Level", 
      value: 7.2, 
      range: "6.5-8.5", 
      status: "optimal", 
      unit: "pH",
      color: "#00ff88"
    },
    { 
      label: "Turbidity", 
      value: 0.3, 
      range: "< 1.0", 
      status: "excellent", 
      unit: "NTU",
      color: "#00ccff"
    },
    { 
      label: "Chlorine", 
      value: 1.2, 
      range: "0.5-2.0", 
      status: "optimal", 
      unit: "mg/L",
      color: "#00ff88"
    },
    { 
      label: "TDS", 
      value: 450, 
      range: "< 500", 
      status: "good", 
      unit: "ppm",
      color: "#ffaa00"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "#00ff88";
      case "optimal": return "#00ff88";
      case "good": return "#ffaa00";
      case "warning": return "#ff8800";
      case "critical": return "#ff4444";
      default: return "#888888";
    }
  };

  return (
    <Card className="p-4 bg-slate-800/50 border-slate-700 h-full">
      <div className="mb-3">
        <h3 className="text-slate-200 font-semibold text-sm">Water Quality</h3>
        <p className="text-slate-400 text-xs">Real-time Parameters</p>
      </div>
      
      <div className="space-y-4">
        {metrics.map((metric, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-300">{metric.label}</span>
              <div className="flex items-center gap-2">
                <span 
                  className="text-sm font-mono font-semibold"
                  style={{ color: metric.color }}
                >
                  {metric.value} {metric.unit}
                </span>
                <div 
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: getStatusColor(metric.status) }}
                />
              </div>
            </div>
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Range: {metric.range}</span>
              <span 
                className="capitalize font-medium"
                style={{ color: getStatusColor(metric.status) }}
              >
                {metric.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-700">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Last Updated</span>
          <span className="text-slate-300 font-mono">15:32:45</span>
        </div>
      </div>
    </Card>
  );
}