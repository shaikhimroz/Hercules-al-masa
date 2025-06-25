import { Facility, Alert, Metric, FacilityMetrics, ChartDataPoint } from "@shared/schema";

export const mockFacilities: Facility[] = [
  {
    id: 1,
    name: "Mumbai Water Treatment Plant",
    location: "Mumbai",
    status: "operational",
    dailyProduction: 2847,
    efficiency: 94,
    latitude: 19.0760,
    longitude: 72.8777,
    lastUpdated: new Date(),
  },
  {
    id: 2,
    name: "Delhi Water Treatment Plant",
    location: "Delhi",
    status: "warning",
    dailyProduction: 1923,
    efficiency: 76,
    latitude: 28.7041,
    longitude: 77.1025,
    lastUpdated: new Date(),
  },
  {
    id: 3,
    name: "Chennai Water Treatment Plant",
    location: "Chennai",
    status: "operational",
    dailyProduction: 2456,
    efficiency: 89,
    latitude: 13.0827,
    longitude: 80.2707,
    lastUpdated: new Date(),
  },
  {
    id: 4,
    name: "Kolkata Water Treatment Plant",
    location: "Kolkata",
    status: "offline",
    dailyProduction: 856,
    efficiency: 32,
    latitude: 22.5726,
    longitude: 88.3639,
    lastUpdated: new Date(),
  },
  {
    id: 5,
    name: "Bangalore Water Treatment Plant",
    location: "Bangalore",
    status: "operational",
    dailyProduction: 2234,
    efficiency: 87,
    latitude: 12.9716,
    longitude: 77.5946,
    lastUpdated: new Date(),
  },
  {
    id: 6,
    name: "Hyderabad Water Treatment Plant",
    location: "Hyderabad",
    status: "operational",
    dailyProduction: 2678,
    efficiency: 91,
    latitude: 17.3850,
    longitude: 78.4867,
    lastUpdated: new Date(),
  },
  {
    id: 7,
    name: "Pune Water Treatment Plant",
    location: "Pune",
    status: "warning",
    dailyProduction: 1756,
    efficiency: 68,
    latitude: 18.5204,
    longitude: 73.8567,
    lastUpdated: new Date(),
  },
  {
    id: 8,
    name: "Ahmedabad Water Treatment Plant",
    location: "Ahmedabad",
    status: "operational",
    dailyProduction: 2112,
    efficiency: 85,
    latitude: 23.0225,
    longitude: 72.5714,
    lastUpdated: new Date(),
  },
  {
    id: 9,
    name: "Jaipur Water Treatment Plant",
    location: "Jaipur",
    status: "operational",
    dailyProduction: 1890,
    efficiency: 83,
    latitude: 26.9124,
    longitude: 75.7873,
    lastUpdated: new Date(),
  },
  {
    id: 10,
    name: "Lucknow Water Treatment Plant",
    location: "Lucknow",
    status: "operational",
    dailyProduction: 1634,
    efficiency: 79,
    latitude: 26.8467,
    longitude: 80.9462,
    lastUpdated: new Date(),
  },
];

export const mockAlerts: Alert[] = [
  {
    id: 1,
    facilityId: 4,
    severity: "critical",
    message: "Kolkata Facility Offline",
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: 2,
    facilityId: 2,
    severity: "medium",
    message: "Delhi High Pressure Detected",
    isActive: true,
    createdAt: new Date(),
  },
  {
    id: 3,
    facilityId: 7,
    severity: "medium",
    message: "Pune Maintenance Due",
    isActive: true,
    createdAt: new Date(),
  },
];

export const generateTimeSeriesData = (points: number = 24): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = new Date();
  
  for (let i = points - 1; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    data.push({
      timestamp: timestamp.toISOString(),
      value: Math.random() * 100 + 50,
    });
  }
  
  return data;
};

export const mockFacilityMetrics: FacilityMetrics = {
  flowRate: generateTimeSeriesData().map(d => ({ ...d, value: d.value * 30 + 2000 })),
  pressure: generateTimeSeriesData().map(d => ({ ...d, value: d.value * 0.05 + 3.5 })),
  energyConsumption: generateTimeSeriesData().map(d => ({ ...d, value: d.value * 2 + 100 })),
  qualityScore: generateTimeSeriesData().map(d => ({ ...d, value: Math.max(85, d.value * 0.15 + 85) })),
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case "operational":
      return "hsl(158, 100%, 50%)"; // neon-green
    case "warning":
      return "hsl(45, 100%, 50%)"; // neon-amber
    case "offline":
      return "hsl(0, 84%, 60%)"; // red
    default:
      return "hsl(240, 5%, 64.9%)"; // muted
  }
};

export const aggregateMetrics = {
  totalProduction: mockFacilities.reduce((sum, f) => sum + f.dailyProduction, 0),
  averageEfficiency: mockFacilities.reduce((sum, f) => sum + f.efficiency, 0) / mockFacilities.length,
  operationalCount: mockFacilities.filter(f => f.status === "operational").length,
  warningCount: mockFacilities.filter(f => f.status === "warning").length,
  offlineCount: mockFacilities.filter(f => f.status === "offline").length,
};
