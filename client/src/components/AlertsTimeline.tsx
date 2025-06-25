import { Card } from "@/components/ui/card";

export function AlertsTimeline() {
  const alerts = [
    { 
      id: 1, 
      time: "15:23", 
      facility: "Medina", 
      message: "System Offline", 
      severity: "critical",
      status: "active"
    },
    { 
      id: 2, 
      time: "14:45", 
      facility: "Jeddah", 
      message: "High Pressure Alert", 
      severity: "warning",
      status: "acknowledged"
    },
    { 
      id: 3, 
      time: "13:12", 
      facility: "Al-Khobar", 
      message: "Maintenance Required", 
      severity: "info",
      status: "resolved"
    },
    { 
      id: 4, 
      time: "12:30", 
      facility: "Riyadh", 
      message: "Filter Replacement Due", 
      severity: "warning",
      status: "pending"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "#ff4444";
      case "warning": return "#ffaa00";
      case "info": return "#00ccff";
      default: return "#888888";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return "●";
      case "acknowledged": return "◐";
      case "resolved": return "✓";
      case "pending": return "○";
      default: return "○";
    }
  };

  return (
    <Card className="p-4 bg-slate-800/50 border-slate-700 h-full">
      <div className="mb-3">
        <h3 className="text-slate-200 font-semibold text-sm">Recent Alerts</h3>
        <p className="text-slate-400 text-xs">Live System Events</p>
      </div>
      
      <div className="space-y-3 max-h-48 overflow-y-auto">
        {alerts.map((alert, index) => (
          <div key={alert.id} className="flex items-start gap-3 p-2 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-colors">
            <div className="flex flex-col items-center gap-1 pt-1">
              <div 
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: getSeverityColor(alert.severity) }}
              />
              {index < alerts.length - 1 && (
                <div className="w-px h-8 bg-slate-600" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono text-slate-300">{alert.time}</span>
                <span 
                  className="text-xs"
                  style={{ color: getSeverityColor(alert.severity) }}
                >
                  {getStatusIcon(alert.status)}
                </span>
              </div>
              <div className="text-xs text-slate-200 font-medium mb-1">
                {alert.facility}
              </div>
              <div className="text-xs text-slate-400 leading-tight">
                {alert.message}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-3 pt-3 border-t border-slate-700">
        <div className="flex justify-between text-xs text-slate-400">
          <span>4 Total Alerts</span>
          <span>2 Active</span>
        </div>
      </div>
    </Card>
  );
}