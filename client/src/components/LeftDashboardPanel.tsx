import { TrendingUp, Zap, Droplets, AlertTriangle, Activity, Shield } from "lucide-react";

export function LeftDashboardPanel() {
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Real-time System Health */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="w-5 h-5 text-emerald-400" />
          <h3 className="text-emerald-400 font-semibold">System Health</h3>
        </div>
        
        <div className="space-y-3">
          {[
            { label: "Network Latency", value: "12ms", status: "optimal", color: "emerald" },
            { label: "Data Throughput", value: "89.2 MB/s", status: "good", color: "cyan" },
            { label: "System Load", value: "34%", status: "normal", color: "blue" },
            { label: "Error Rate", value: "0.02%", status: "minimal", color: "green" }
          ].map((metric, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-slate-300 text-sm">{metric.label}</span>
              <div className="flex items-center gap-2">
                <span className={`text-${metric.color}-400 font-mono text-sm`}>{metric.value}</span>
                <div className={`w-2 h-2 bg-${metric.color}-400 rounded-full animate-pulse`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Critical Alerts Console */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-5 h-5 text-amber-400" />
          <h3 className="text-amber-400 font-semibold">Alert Console</h3>
        </div>
        
        <div className="space-y-2">
          {[
            { facility: "Jeddah", message: "High pressure detected", severity: "warning", time: "2m ago" },
            { facility: "Al-Khobar", message: "Maintenance required", severity: "info", time: "5m ago" },
            { facility: "Riyadh", message: "Optimal performance", severity: "success", time: "1m ago" }
          ].map((alert, index) => (
            <div key={index} className="bg-slate-800/50 rounded-lg p-2 border-l-2 border-amber-400/50">
              <div className="flex items-center justify-between">
                <span className="text-slate-200 text-xs font-medium">{alert.facility}</span>
                <span className="text-slate-400 text-xs">{alert.time}</span>
              </div>
              <p className="text-slate-300 text-xs mt-1">{alert.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50 flex-1">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-cyan-400" />
          <h3 className="text-cyan-400 font-semibold">Performance</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Droplets, label: "Flow Rate", value: "2.4k", unit: "L/s", color: "blue" },
            { icon: Zap, label: "Power", value: "847", unit: "kW", color: "yellow" },
            { icon: Shield, label: "Quality", value: "98.7", unit: "%", color: "green" },
            { icon: Activity, label: "Uptime", value: "99.9", unit: "%", color: "emerald" }
          ].map((metric, index) => (
            <div key={index} className="bg-slate-800/30 rounded-lg p-3 text-center">
              <metric.icon className={`w-4 h-4 text-${metric.color}-400 mx-auto mb-1`} />
              <div className={`text-${metric.color}-400 text-lg font-bold font-mono`}>
                {metric.value}
              </div>
              <div className="text-slate-400 text-xs">{metric.unit}</div>
              <div className="text-slate-300 text-xs mt-1">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}