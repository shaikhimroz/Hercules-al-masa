import { useState } from "react";
import { useRoute } from "wouter";
import { mockFacilities } from "@/lib/mockData";

export default function Maintenance() {
  const [, params] = useRoute("/facility/:id/maintenance");
  const facilityId = params?.id ? parseInt(params.id) : 1;
  const facility = mockFacilities.find(f => f.id === facilityId) || mockFacilities[0];
  const [selectedTab, setSelectedTab] = useState("active");

  const activeAlarms = [
    { id: "ALM001", severity: "critical", equipment: "HP Pump 1", message: "Vibration Level High", time: "14:23", acknowledged: false },
    { id: "ALM002", severity: "medium", equipment: "RO Membrane 3", message: "Differential Pressure High", time: "13:45", acknowledged: true },
    { id: "ALM003", severity: "low", equipment: "Filter Bank A", message: "Backwash Due", time: "12:30", acknowledged: false },
    { id: "ALM004", severity: "medium", equipment: "Chemical Tank", message: "Low Level Warning", time: "11:15", acknowledged: true }
  ];

  const maintenanceSchedule = [
    { id: "MT001", equipment: "RO Membranes", type: "planned", description: "Quarterly Replacement", due: "2025-07-01", status: "scheduled" },
    { id: "MT002", equipment: "Feed Pumps", type: "preventive", description: "Bearing Lubrication", due: "2025-06-28", status: "overdue" },
    { id: "MT003", equipment: "Control Valves", type: "planned", description: "Calibration Check", due: "2025-07-05", status: "scheduled" },
    { id: "MT004", equipment: "Emergency Generator", type: "preventive", description: "Monthly Test Run", due: "2025-06-30", status: "scheduled" }
  ];

  const mtbfData = [
    { equipment: "HP Pump 1", mtbf: 2847, target: 3000, trend: "declining" },
    { equipment: "HP Pump 2", mtbf: 3245, target: 3000, trend: "stable" },
    { equipment: "RO System", mtbf: 1876, target: 2500, trend: "improving" },
    { equipment: "Control System", mtbf: 4521, target: 4000, trend: "stable" }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "hsl(0, 84%, 60%)";
      case "medium": return "hsl(45, 100%, 50%)";
      case "low": return "hsl(158, 100%, 50%)";
      default: return "hsl(180, 100%, 50%)";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "overdue": return "hsl(0, 84%, 60%)";
      case "scheduled": return "hsl(158, 100%, 50%)";
      case "in-progress": return "hsl(45, 100%, 50%)";
      default: return "hsl(180, 100%, 50%)";
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "improving": return "hsl(158, 100%, 50%)";
      case "declining": return "hsl(0, 84%, 60%)";
      case "stable": return "hsl(45, 100%, 50%)";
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
              Maintenance & Alarms - {facility.name}
            </h1>
            <div className="text-sm text-gray-400 font-mono">
              CMMS Integration | Predictive Maintenance Dashboard
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-sm text-gray-400 font-mono">Active Alarms</div>
              <div className="text-lg text-[hsl(0,84%,60%)] font-mono text-glow">
                {activeAlarms.filter(a => !a.acknowledged).length}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-400 font-mono">Overdue Tasks</div>
              <div className="text-lg text-[hsl(45,100%,50%)] font-mono text-glow">
                {maintenanceSchedule.filter(m => m.status === "overdue").length}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 grid-rows-6 gap-4 h-5/6">
        {/* Active Alarms */}
        <div className="col-span-8 row-span-3 cyberpunk-card rounded-lg p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-[hsl(180,100%,50%)] font-mono text-glow">
              ACTIVE ALARMS BY SEVERITY
            </div>
            <div className="flex space-x-2">
              <button 
                onClick={() => setSelectedTab("active")}
                className={`px-3 py-1 rounded text-xs font-mono transition-all ${
                  selectedTab === "active" ? 'cyberpunk-card text-[hsl(180,100%,50%)]' : 'text-gray-400 hover:text-white'
                }`}
              >
                ACTIVE
              </button>
              <button 
                onClick={() => setSelectedTab("acknowledged")}
                className={`px-3 py-1 rounded text-xs font-mono transition-all ${
                  selectedTab === "acknowledged" ? 'cyberpunk-card text-[hsl(180,100%,50%)]' : 'text-gray-400 hover:text-white'
                }`}
              >
                ACKNOWLEDGED
              </button>
            </div>
          </div>
          <div className="space-y-2 overflow-y-auto h-full">
            {activeAlarms
              .filter(alarm => selectedTab === "active" ? !alarm.acknowledged : alarm.acknowledged)
              .map((alarm) => (
              <div key={alarm.id} className="holographic rounded-lg p-3 relative">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-3 h-3 rounded-full animate-glow-pulse"
                      style={{ backgroundColor: getSeverityColor(alarm.severity) }}
                    />
                    <div>
                      <div className="text-sm font-mono text-white">{alarm.equipment}</div>
                      <div className="text-xs font-mono text-gray-300">{alarm.message}</div>
                      <div className="text-xs font-mono text-gray-500">{alarm.time}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div 
                      className="text-xs font-mono font-bold px-2 py-1 rounded"
                      style={{ 
                        color: getSeverityColor(alarm.severity),
                        backgroundColor: `${getSeverityColor(alarm.severity)}20`
                      }}
                    >
                      {alarm.severity.toUpperCase()}
                    </div>
                    {!alarm.acknowledged && (
                      <button className="text-xs font-mono text-[hsl(180,100%,50%)] hover:text-glow transition-all">
                        ACK
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MTBF Analysis */}
        <div className="col-span-4 row-span-3 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            MEAN TIME BETWEEN FAILURES
          </div>
          <div className="space-y-3 overflow-y-auto">
            {mtbfData.map((item) => (
              <div key={item.equipment} className="holographic rounded p-3">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-2">
                  {item.equipment}
                </div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-mono text-gray-300">Current MTBF</span>
                  <span className="text-sm font-mono text-white">{item.mtbf}h</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-mono text-gray-300">Target</span>
                  <span className="text-sm font-mono text-[hsl(45,100%,50%)]">{item.target}h</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-gray-300">Trend</span>
                  <span 
                    className="text-xs font-mono font-bold"
                    style={{ color: getTrendColor(item.trend) }}
                  >
                    {item.trend.toUpperCase()}
                  </span>
                </div>
                <div className="w-full h-1 bg-gray-700 rounded mt-2 overflow-hidden">
                  <div 
                    className="h-full rounded animate-glow-pulse"
                    style={{ 
                      width: `${Math.min((item.mtbf / item.target) * 100, 100)}%`,
                      backgroundColor: item.mtbf >= item.target ? "hsl(158, 100%, 50%)" : "hsl(45, 100%, 50%)",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Maintenance Schedule */}
        <div className="col-span-8 row-span-3 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            PLANNED vs UNPLANNED MAINTENANCE
          </div>
          <div className="grid grid-cols-2 gap-4 h-full">
            <div>
              <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-2">UPCOMING TASKS</div>
              <div className="space-y-2 overflow-y-auto">
                {maintenanceSchedule.map((task) => (
                  <div key={task.id} className="holographic rounded p-2">
                    <div className="flex justify-between items-start mb-1">
                      <div className="text-xs font-mono text-white">{task.equipment}</div>
                      <div 
                        className="text-xs font-mono font-bold"
                        style={{ color: getStatusColor(task.status) }}
                      >
                        {task.status.toUpperCase()}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-gray-300 mb-1">{task.description}</div>
                    <div className="flex justify-between">
                      <span className="text-xs font-mono text-gray-400">{task.type}</span>
                      <span className="text-xs font-mono text-[hsl(45,100%,50%)]">{task.due}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-2">MAINTENANCE METRICS</div>
              <div className="space-y-3">
                <div className="holographic rounded p-3">
                  <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-1">Planned vs Unplanned</div>
                  <div className="flex justify-between">
                    <div className="text-center">
                      <div className="text-lg text-[hsl(158,100%,50%)] font-mono text-glow">78%</div>
                      <div className="text-xs font-mono text-gray-400">Planned</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg text-[hsl(45,100%,50%)] font-mono text-glow">22%</div>
                      <div className="text-xs font-mono text-gray-400">Unplanned</div>
                    </div>
                  </div>
                </div>
                <div className="holographic rounded p-3">
                  <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-1">Work Order Status</div>
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-xs font-mono text-gray-300">Open</span>
                      <span className="text-xs font-mono text-[hsl(45,100%,50%)]">12</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs font-mono text-gray-300">In Progress</span>
                      <span className="text-xs font-mono text-[hsl(180,100%,50%)]">5</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs font-mono text-gray-300">Completed</span>
                      <span className="text-xs font-mono text-[hsl(158,100%,50%)]">89</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Condition Monitoring */}
        <div className="col-span-4 row-span-3 cyberpunk-card rounded-lg p-4">
          <div className="text-sm text-[hsl(180,100%,50%)] mb-4 font-mono text-glow">
            VIBRATION & CONDITION MONITORING
          </div>
          <div className="space-y-3">
            {["HP Pump 1", "HP Pump 2", "RO Feed Pump", "Distribution Pump"].map((equipment, index) => (
              <div key={equipment} className="holographic rounded p-2">
                <div className="text-xs text-[hsl(180,100%,50%)] font-mono mb-1">{equipment}</div>
                <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                  <div>
                    <span className="text-gray-400">Vib:</span>
                    <span className="text-[hsl(158,100%,50%)]"> 2.1mm/s</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Temp:</span>
                    <span className="text-[hsl(45,100%,50%)]"> 67°C</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Status:</span>
                    <span className="text-[hsl(158,100%,50%)]"> OK</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}