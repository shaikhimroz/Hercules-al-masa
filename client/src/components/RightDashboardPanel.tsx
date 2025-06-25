import { BarChart3, Gauge, MapPin, Clock, Database, Wifi } from "lucide-react";

export function RightDashboardPanel() {
  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Live Production Stats */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <BarChart3 className="w-5 h-5 text-blue-400" />
          <h3 className="text-blue-400 font-semibold">Production Stats</h3>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-slate-300 text-sm">Total Output</span>
            <span className="text-blue-400 font-mono text-lg font-bold">18.4M L</span>
          </div>
          
          <div className="bg-slate-800/50 rounded-lg p-2">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Daily Target</span>
              <span>87% Complete</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full" 
                   style={{ width: '87%' }}>
                <div className="h-full bg-gradient-to-r from-transparent to-white/20 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-slate-800/30 rounded p-2">
              <div className="text-green-400 font-mono text-sm font-bold">2.1k</div>
              <div className="text-slate-400 text-xs">L/min</div>
            </div>
            <div className="bg-slate-800/30 rounded p-2">
              <div className="text-amber-400 font-mono text-sm font-bold">94.2%</div>
              <div className="text-slate-400 text-xs">Efficiency</div>
            </div>
          </div>
        </div>
      </div>

      {/* Regional Status Matrix */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-5 h-5 text-emerald-400" />
          <h3 className="text-emerald-400 font-semibold">Regional Status</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {[
            { region: "Central", status: "optimal", facilities: 3, color: "emerald" },
            { region: "Western", status: "warning", facilities: 3, color: "amber" },
            { region: "Eastern", status: "optimal", facilities: 3, color: "emerald" },
            { region: "Northern", status: "normal", facilities: 1, color: "blue" }
          ].map((region, index) => (
            <div key={index} className="bg-slate-800/30 rounded-lg p-2 border border-slate-700/30">
              <div className="flex items-center justify-between mb-1">
                <span className="text-slate-200 text-xs font-medium">{region.region}</span>
                <div className={`w-2 h-2 bg-${region.color}-400 rounded-full animate-pulse`}></div>
              </div>
              <div className="text-slate-400 text-xs">{region.facilities} facilities</div>
              <div className={`text-${region.color}-400 text-xs font-medium capitalize`}>{region.status}</div>
            </div>
          ))}
        </div>
      </div>

      {/* System Resources Monitor */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-4 border border-slate-700/50 flex-1">
        <div className="flex items-center gap-2 mb-3">
          <Database className="w-5 h-5 text-purple-400" />
          <h3 className="text-purple-400 font-semibold">Resources</h3>
        </div>
        
        <div className="space-y-3">
          {[
            { label: "CPU Usage", value: 42, color: "blue", unit: "%" },
            { label: "Memory", value: 68, color: "purple", unit: "%" },
            { label: "Storage", value: 23, color: "green", unit: "%" },
            { label: "Network", value: 89, color: "cyan", unit: "%" }
          ].map((resource, index) => (
            <div key={index} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-slate-300">{resource.label}</span>
                <span className={`text-${resource.color}-400 font-mono`}>
                  {resource.value}{resource.unit}
                </span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-1.5">
                <div 
                  className={`bg-${resource.color}-400 h-1.5 rounded-full transition-all duration-500`}
                  style={{ width: `${resource.value}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Connection Status */}
        <div className="mt-4 pt-3 border-t border-slate-700/50">
          <div className="flex items-center gap-2">
            <Wifi className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm font-medium">All Systems Connected</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <Clock className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400 text-xs">Last sync: 2 seconds ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}