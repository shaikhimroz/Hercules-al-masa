import { type Facility, type InsertFacility, type Metric, type InsertMetric, type Alert, type InsertAlert, type DashboardWidget, type InsertDashboardWidget, type AdminConfig, type InsertAdminConfig, type Material, type InsertMaterial, type UpdateMaterial, type StorageTank, type InsertStorageTank, type UpdateStorageTank, type BinMaterial, type InsertBinMaterial, type UpdateBinMaterial } from "@shared/schema";

export interface IStorage {
  // Facilities
  getAllFacilities(): Promise<Facility[]>;
  getFacility(id: number): Promise<Facility | undefined>;
  createFacility(facility: InsertFacility): Promise<Facility>;
  
  // Metrics
  getFacilityMetrics(facilityId: number): Promise<Metric[]>;
  createMetric(metric: InsertMetric): Promise<Metric>;
  
  // Alerts
  getAllAlerts(): Promise<Alert[]>;
  getFacilityAlerts(facilityId: number): Promise<Alert[]>;
  createAlert(alert: InsertAlert): Promise<Alert>;
  updateAlert(id: number, updates: Partial<Alert>): Promise<Alert | undefined>;
  
  // Dashboard Widgets
  getAllWidgets(): Promise<DashboardWidget[]>;
  getWidget(id: number): Promise<DashboardWidget | undefined>;
  createWidget(widget: InsertDashboardWidget): Promise<DashboardWidget>;
  updateWidget(id: number, updates: Partial<DashboardWidget>): Promise<DashboardWidget | undefined>;
  updateWidgetPositions(widgets: { id: number; position: number }[]): Promise<void>;
  deleteWidget(id: number): Promise<boolean>;
  
  // Admin Configuration
  getAllAdminConfigs(): Promise<AdminConfig[]>;
  getAdminConfigsByType(configType: string): Promise<AdminConfig[]>;
  createAdminConfig(config: InsertAdminConfig): Promise<AdminConfig>;
  updateAdminConfig(id: number, updates: Partial<AdminConfig>): Promise<AdminConfig | undefined>;
  deleteAdminConfig(id: number): Promise<boolean>;
  
  // Materials Management
  getAllMaterials(): Promise<Material[]>;
  getMaterial(id: number): Promise<Material | undefined>;
  createMaterial(material: InsertMaterial): Promise<Material>;
  updateMaterial(id: number, updates: UpdateMaterial): Promise<Material | undefined>;
  deleteMaterial(id: number): Promise<boolean>;
  
  // Storage Tanks Management
  getAllStorageTanks(): Promise<StorageTank[]>;
  getStorageTank(id: number): Promise<StorageTank | undefined>;
  createStorageTank(tank: InsertStorageTank): Promise<StorageTank>;
  updateStorageTank(id: number, updates: UpdateStorageTank): Promise<StorageTank | undefined>;
  deleteStorageTank(id: number): Promise<boolean>;
  
  // Bin Materials Management
  getAllBinMaterials(): Promise<BinMaterial[]>;
  getBinMaterial(id: number): Promise<BinMaterial | undefined>;
  createBinMaterial(binMaterial: InsertBinMaterial): Promise<BinMaterial>;
  updateBinMaterial(id: number, updates: UpdateBinMaterial): Promise<BinMaterial | undefined>;
  deleteBinMaterial(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private facilities: Map<number, Facility>;
  private metrics: Map<number, Metric>;
  private alerts: Map<number, Alert>;
  private dashboardWidgets: Map<number, DashboardWidget>;
  private adminConfigs: Map<number, AdminConfig>;
  private materials: Map<number, Material>;
  private storageTanks: Map<number, StorageTank>;
  private binMaterials: Map<number, BinMaterial>;
  private currentFacilityId: number;
  private currentMetricId: number;
  private currentAlertId: number;
  private currentWidgetId: number;
  private currentAdminConfigId: number;
  private currentMaterialId: number;
  private currentStorageTankId: number;
  private currentBinMaterialId: number;

  constructor() {
    this.facilities = new Map();
    this.metrics = new Map();
    this.alerts = new Map();
    this.dashboardWidgets = new Map();
    this.adminConfigs = new Map();
    this.materials = new Map();
    this.storageTanks = new Map();
    this.binMaterials = new Map();
    this.currentFacilityId = 1;
    this.currentMetricId = 1;
    this.currentAlertId = 1;
    this.currentWidgetId = 1;
    this.currentAdminConfigId = 1;
    this.currentMaterialId = 1;
    this.currentStorageTankId = 1;
    this.currentBinMaterialId = 1;
    
    // Initialize with mock data
    this.initializeMockData();
  }

  private initializeMockData() {
    // Add mock facilities
    const mockFacilities = [
      { name: "Mumbai Water Treatment Plant", location: "Mumbai", status: "operational", dailyProduction: 2847, efficiency: 94, latitude: 19.0760, longitude: 72.8777 },
      { name: "Delhi Water Treatment Plant", location: "Delhi", status: "warning", dailyProduction: 1923, efficiency: 76, latitude: 28.7041, longitude: 77.1025 },
      { name: "Chennai Water Treatment Plant", location: "Chennai", status: "operational", dailyProduction: 2456, efficiency: 89, latitude: 13.0827, longitude: 80.2707 },
      { name: "Kolkata Water Treatment Plant", location: "Kolkata", status: "offline", dailyProduction: 856, efficiency: 32, latitude: 22.5726, longitude: 88.3639 },
      { name: "Bangalore Water Treatment Plant", location: "Bangalore", status: "operational", dailyProduction: 2234, efficiency: 87, latitude: 12.9716, longitude: 77.5946 },
      { name: "Hyderabad Water Treatment Plant", location: "Hyderabad", status: "operational", dailyProduction: 2678, efficiency: 91, latitude: 17.3850, longitude: 78.4867 },
      { name: "Pune Water Treatment Plant", location: "Pune", status: "warning", dailyProduction: 1756, efficiency: 68, latitude: 18.5204, longitude: 73.8567 },
      { name: "Ahmedabad Water Treatment Plant", location: "Ahmedabad", status: "operational", dailyProduction: 2112, efficiency: 85, latitude: 23.0225, longitude: 72.5714 },
      { name: "Jaipur Water Treatment Plant", location: "Jaipur", status: "operational", dailyProduction: 1890, efficiency: 83, latitude: 26.9124, longitude: 75.7873 },
      { name: "Lucknow Water Treatment Plant", location: "Lucknow", status: "operational", dailyProduction: 1634, efficiency: 79, latitude: 26.8467, longitude: 80.9462 },
    ];

    mockFacilities.forEach(facility => {
      const id = this.currentFacilityId++;
      this.facilities.set(id, {
        id,
        ...facility,
        lastUpdated: new Date(),
      });
    });

    // Add mock alerts
    const mockAlerts = [
      { facilityId: 4, severity: "critical", message: "Kolkata Facility Offline", isActive: true },
      { facilityId: 2, severity: "medium", message: "Delhi High Pressure Detected", isActive: true },
      { facilityId: 7, severity: "medium", message: "Pune Maintenance Due", isActive: true },
    ];

    mockAlerts.forEach(alert => {
      const id = this.currentAlertId++;
      this.alerts.set(id, {
        id,
        ...alert,
        createdAt: new Date(),
      });
    });

    // Initialize mock dashboard widgets
    const mockWidgets = [
      { title: "Flow Rate Monitor", chartType: "line", metricType: "flow", facilityId: 1, position: 0, width: 2, height: 1 },
      { title: "Pressure Gauge", chartType: "gauge", metricType: "pressure", facilityId: 1, position: 1, width: 1, height: 1 },
      { title: "Quality Analysis", chartType: "pie", metricType: "quality", facilityId: 1, position: 2, width: 1, height: 1 },
      { title: "Energy Consumption", chartType: "bar", metricType: "energy", facilityId: null, position: 3, width: 2, height: 1 },
    ];

    mockWidgets.forEach(widget => {
      const id = this.currentWidgetId++;
      this.dashboardWidgets.set(id, {
        id,
        ...widget,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    // Initialize admin configuration
    const mockAdminConfigs = [
      // Chart types
      { configType: "chart_types", configValue: "line", displayName: "Line Chart", isEnabled: true, sortOrder: 1 },
      { configType: "chart_types", configValue: "bar", displayName: "Bar Chart", isEnabled: true, sortOrder: 2 },
      { configType: "chart_types", configValue: "pie", displayName: "Pie Chart", isEnabled: true, sortOrder: 3 },
      { configType: "chart_types", configValue: "donut", displayName: "Donut Chart", isEnabled: true, sortOrder: 4 },
      { configType: "chart_types", configValue: "gauge", displayName: "Gauge", isEnabled: true, sortOrder: 5 },
      
      // Metric types
      { configType: "metric_types", configValue: "pressure", displayName: "Pressure", isEnabled: true, sortOrder: 1 },
      { configType: "metric_types", configValue: "flow", displayName: "Flow Rate", isEnabled: true, sortOrder: 2 },
      { configType: "metric_types", configValue: "quality", displayName: "Water Quality", isEnabled: true, sortOrder: 3 },
      { configType: "metric_types", configValue: "energy", displayName: "Energy Consumption", isEnabled: true, sortOrder: 4 },
    ];

    mockAdminConfigs.forEach(config => {
      const id = this.currentAdminConfigId++;
      this.adminConfigs.set(id, {
        id,
        ...config,
        createdAt: new Date(),
      });
    });

    // Initialize mock materials
    const mockMaterials = [
      {
        name: 'Mixed Acid',
        code: 'MAT-001',
        type: 'Raw Material',
        stock: 15000,
        unit: 'KG',
        cost: 5.5,
        reorderLevel: 10000,
        status: 'In Stock',
        supplier: 'Chemical Corp',
        description: 'Industrial grade mixed acid for water treatment'
      },
      {
        name: 'Corn Meal',
        code: 'CNO-001',
        type: 'Raw Material',
        stock: 8500,
        unit: 'KG',
        cost: 1.25,
        reorderLevel: 5000,
        status: 'Low Stock',
        supplier: 'Farm Supply Co',
        description: 'Organic corn meal for filtration process'
      },
      {
        name: 'Sodium Acid',
        code: 'SCA-002',
        type: 'Treated Material',
        stock: 2300,
        unit: 'L',
        cost: 12.8,
        reorderLevel: 3000,
        status: 'Critical',
        supplier: 'Industrial Chemicals Ltd',
        description: 'Sodium-based acid solution for pH adjustment'
      },
      {
        name: 'Filter Media',
        code: 'MH-004',
        type: 'Raw Material',
        stock: 450,
        unit: 'Units',
        cost: 45.0,
        reorderLevel: 200,
        status: 'In Stock',
        supplier: 'Filter Systems Inc',
        description: 'High-grade filter media for water purification'
      },
      {
        name: 'Chlorine Solution',
        code: 'CHL-005',
        type: 'Treated Material',
        stock: 12000,
        unit: 'L',
        cost: 8.2,
        reorderLevel: 8000,
        status: 'In Stock',
        supplier: 'Chemical Corp',
        description: 'Chlorine solution for water disinfection'
      }
    ];

    mockMaterials.forEach(material => {
      const id = this.currentMaterialId++;
      this.materials.set(id, {
        id,
        ...material,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    // Initialize mock storage tanks
    const mockStorageTanks = [
      {
        tankId: 'SILO-01',
        name: 'Silo #1',
        material: 'Corn',
        capacity: 1000,
        current: 840,
        temperature: 25.5,
        humidity: 45.2,
        status: 'Online',
        utilization: 84,
        location: 'Zone A'
      },
      {
        tankId: 'SILO-02',
        name: 'Silo #2',
        material: 'Wheat Feed',
        capacity: 800,
        current: 344,
        temperature: 23.8,
        humidity: 42.1,
        status: 'Warning',
        utilization: 43,
        location: 'Zone A'
      },
      {
        tankId: 'SILO-03',
        name: 'Silo #3',
        material: 'Soybean',
        capacity: 900,
        current: 756,
        temperature: 24.2,
        humidity: 38.7,
        status: 'Online',
        utilization: 84,
        location: 'Zone B'
      },
      {
        tankId: 'SILO-04',
        name: 'Silo #4',
        material: 'Barley',
        capacity: 600,
        current: 0,
        temperature: 22.1,
        humidity: 35.8,
        status: 'Offline',
        utilization: 0,
        location: 'Zone B'
      },
      {
        tankId: 'SILO-05',
        name: 'Silo #5',
        material: 'Rice Meal',
        capacity: 750,
        current: 525,
        temperature: 26.1,
        humidity: 41.5,
        status: 'Online',
        utilization: 70,
        location: 'Zone C'
      },
      {
        tankId: 'SILO-06',
        name: 'Silo #6',
        material: 'Mixed Feed',
        capacity: 850,
        current: 127,
        temperature: 24.7,
        humidity: 39.2,
        status: 'Warning',
        utilization: 15,
        location: 'Zone C'
      }
    ];

    mockStorageTanks.forEach(tank => {
      const id = this.currentStorageTankId++;
      this.storageTanks.set(id, {
        id,
        ...tank,
        lastUpdated: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    // Initialize mock bin materials
    const mockBinMaterials = [
      { binName: '101', materialName: 'Corn', materialCode: '100215', hlActive: true, lockActive: false },
      { binName: '102', materialName: 'Wheat Feed', materialCode: '100216', hlActive: true, lockActive: true },
      { binName: '103', materialName: 'Soybean', materialCode: '100217', hlActive: false, lockActive: false },
      { binName: '104', materialName: 'Barley', materialCode: '100218', hlActive: true, lockActive: false },
      { binName: '105', materialName: 'Rice Meal', materialCode: '100219', hlActive: true, lockActive: true },
      { binName: '106', materialName: 'Mixed Feed', materialCode: '100220', hlActive: false, lockActive: false },
      { binName: '107', materialName: 'Oat Meal', materialCode: '100221', hlActive: true, lockActive: false },
      { binName: '108', materialName: 'Sunflower Meal', materialCode: '100222', hlActive: true, lockActive: true },
      { binName: '109', materialName: 'Canola Meal', materialCode: '100223', hlActive: false, lockActive: false },
      { binName: '110', materialName: 'Pea Protein', materialCode: '100224', hlActive: true, lockActive: false }
    ];

    mockBinMaterials.forEach(binMaterial => {
      const id = this.currentBinMaterialId++;
      this.binMaterials.set(id, {
        id,
        ...binMaterial,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });
  }

  async getAllFacilities(): Promise<Facility[]> {
    return Array.from(this.facilities.values());
  }

  async getFacility(id: number): Promise<Facility | undefined> {
    return this.facilities.get(id);
  }

  async createFacility(insertFacility: InsertFacility): Promise<Facility> {
    const id = this.currentFacilityId++;
    const facility: Facility = {
      ...insertFacility,
      id,
      lastUpdated: new Date(),
    };
    this.facilities.set(id, facility);
    return facility;
  }

  async getFacilityMetrics(facilityId: number): Promise<Metric[]> {
    return Array.from(this.metrics.values()).filter(m => m.facilityId === facilityId);
  }

  async createMetric(insertMetric: InsertMetric): Promise<Metric> {
    const id = this.currentMetricId++;
    const metric: Metric = {
      id,
      facilityId: insertMetric.facilityId || null,
      metricType: insertMetric.metricType,
      value: insertMetric.value,
      unit: insertMetric.unit,
      timestamp: new Date(),
    };
    this.metrics.set(id, metric);
    return metric;
  }

  async getAllAlerts(): Promise<Alert[]> {
    return Array.from(this.alerts.values());
  }

  async getFacilityAlerts(facilityId: number): Promise<Alert[]> {
    return Array.from(this.alerts.values()).filter(a => a.facilityId === facilityId);
  }

  async createAlert(insertAlert: InsertAlert): Promise<Alert> {
    const id = this.currentAlertId++;
    const alert: Alert = {
      id,
      facilityId: insertAlert.facilityId || null,
      severity: insertAlert.severity,
      message: insertAlert.message,
      isActive: insertAlert.isActive ?? true,
      createdAt: new Date(),
    };
    this.alerts.set(id, alert);
    return alert;
  }

  async updateAlert(id: number, updates: Partial<Alert>): Promise<Alert | undefined> {
    const alert = this.alerts.get(id);
    if (!alert) return undefined;
    
    const updatedAlert = { ...alert, ...updates };
    this.alerts.set(id, updatedAlert);
    return updatedAlert;
  }

  // Dashboard Widget Methods
  async getAllWidgets(): Promise<DashboardWidget[]> {
    return Array.from(this.dashboardWidgets.values()).sort((a, b) => a.position - b.position);
  }

  async getWidget(id: number): Promise<DashboardWidget | undefined> {
    return this.dashboardWidgets.get(id);
  }

  async createWidget(insertWidget: InsertDashboardWidget): Promise<DashboardWidget> {
    const id = this.currentWidgetId++;
    const widget: DashboardWidget = {
      id,
      title: insertWidget.title,
      chartType: insertWidget.chartType,
      metricType: insertWidget.metricType,
      facilityId: insertWidget.facilityId ?? null,
      position: insertWidget.position ?? 0,
      width: insertWidget.width ?? 1,
      height: insertWidget.height ?? 1,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.dashboardWidgets.set(id, widget);
    return widget;
  }

  async updateWidget(id: number, updates: Partial<DashboardWidget>): Promise<DashboardWidget | undefined> {
    const widget = this.dashboardWidgets.get(id);
    if (!widget) return undefined;
    
    const updatedWidget = { ...widget, ...updates, updatedAt: new Date() };
    this.dashboardWidgets.set(id, updatedWidget);
    return updatedWidget;
  }

  async updateWidgetPositions(widgets: { id: number; position: number }[]): Promise<void> {
    for (const { id, position } of widgets) {
      const widget = this.dashboardWidgets.get(id);
      if (widget) {
        this.dashboardWidgets.set(id, { ...widget, position, updatedAt: new Date() });
      }
    }
  }

  async deleteWidget(id: number): Promise<boolean> {
    return this.dashboardWidgets.delete(id);
  }

  // Admin Configuration Methods
  async getAllAdminConfigs(): Promise<AdminConfig[]> {
    return Array.from(this.adminConfigs.values()).sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  }

  async getAdminConfigsByType(configType: string): Promise<AdminConfig[]> {
    return Array.from(this.adminConfigs.values())
      .filter(config => config.configType === configType)
      .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
  }

  async createAdminConfig(insertConfig: InsertAdminConfig): Promise<AdminConfig> {
    const id = this.currentAdminConfigId++;
    const config: AdminConfig = {
      id,
      configType: insertConfig.configType,
      configValue: insertConfig.configValue,
      displayName: insertConfig.displayName,
      isEnabled: insertConfig.isEnabled ?? true,
      sortOrder: insertConfig.sortOrder ?? 0,
      createdAt: new Date(),
    };
    this.adminConfigs.set(id, config);
    return config;
  }

  async updateAdminConfig(id: number, updates: Partial<AdminConfig>): Promise<AdminConfig | undefined> {
    const config = this.adminConfigs.get(id);
    if (!config) return undefined;
    
    const updatedConfig = { ...config, ...updates };
    this.adminConfigs.set(id, updatedConfig);
    return updatedConfig;
  }

  async deleteAdminConfig(id: number): Promise<boolean> {
    return this.adminConfigs.delete(id);
  }

  // Materials Management Methods
  async getAllMaterials(): Promise<Material[]> {
    return Array.from(this.materials.values()).sort((a, b) => a.name.localeCompare(b.name));
  }

  async getMaterial(id: number): Promise<Material | undefined> {
    return this.materials.get(id);
  }

  async createMaterial(insertMaterial: InsertMaterial): Promise<Material> {
    const id = this.currentMaterialId++;
    
    // Auto-calculate status based on stock levels
    let status = 'In Stock';
    if (insertMaterial.stock <= 0) {
      status = 'Out of Stock';
    } else if (insertMaterial.stock < insertMaterial.reorderLevel * 0.5) {
      status = 'Critical';
    } else if (insertMaterial.stock < insertMaterial.reorderLevel) {
      status = 'Low Stock';
    }

    const material: Material = {
      id,
      ...insertMaterial,
      status: insertMaterial.status || status,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.materials.set(id, material);
    return material;
  }

  async updateMaterial(id: number, updates: UpdateMaterial): Promise<Material | undefined> {
    const material = this.materials.get(id);
    if (!material) return undefined;
    
    // Auto-calculate status if stock or reorderLevel is being updated
    let status = material.status;
    const newStock = updates.stock ?? material.stock;
    const newReorderLevel = updates.reorderLevel ?? material.reorderLevel;
    
    if (updates.stock !== undefined || updates.reorderLevel !== undefined) {
      if (newStock <= 0) {
        status = 'Out of Stock';
      } else if (newStock < newReorderLevel * 0.5) {
        status = 'Critical';
      } else if (newStock < newReorderLevel) {
        status = 'Low Stock';
      } else {
        status = 'In Stock';
      }
    }

    const updatedMaterial = { 
      ...material, 
      ...updates, 
      status: updates.status || status,
      updatedAt: new Date() 
    };
    this.materials.set(id, updatedMaterial);
    return updatedMaterial;
  }

  async deleteMaterial(id: number): Promise<boolean> {
    return this.materials.delete(id);
  }

  // Storage Tanks Management Methods
  async getAllStorageTanks(): Promise<StorageTank[]> {
    return Array.from(this.storageTanks.values()).sort((a, b) => a.tankId.localeCompare(b.tankId));
  }

  async getStorageTank(id: number): Promise<StorageTank | undefined> {
    return this.storageTanks.get(id);
  }

  async createStorageTank(insertTank: InsertStorageTank): Promise<StorageTank> {
    const id = this.currentStorageTankId++;
    
    // Auto-calculate utilization
    const utilization = insertTank.capacity > 0 ? (insertTank.current / insertTank.capacity) * 100 : 0;
    
    // Auto-determine status based on utilization and current level
    let status = insertTank.status || 'Online';
    if (insertTank.current <= 0) {
      status = 'Offline';
    } else if (utilization < 20) {
      status = 'Warning';
    }

    const tank: StorageTank = {
      id,
      ...insertTank,
      utilization,
      status,
      lastUpdated: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.storageTanks.set(id, tank);
    return tank;
  }

  async updateStorageTank(id: number, updates: UpdateStorageTank): Promise<StorageTank | undefined> {
    const tank = this.storageTanks.get(id);
    if (!tank) return undefined;
    
    // Recalculate utilization if capacity or current is updated
    const newCapacity = updates.capacity ?? tank.capacity;
    const newCurrent = updates.current ?? tank.current;
    const utilization = newCapacity > 0 ? (newCurrent / newCapacity) * 100 : 0;
    
    // Auto-update status based on new values
    let status = tank.status;
    if (updates.current !== undefined || updates.capacity !== undefined) {
      if (newCurrent <= 0) {
        status = 'Offline';
      } else if (utilization < 20) {
        status = 'Warning';
      } else {
        status = 'Online';
      }
    }

    const updatedTank = { 
      ...tank, 
      ...updates, 
      utilization,
      status: updates.status || status,
      lastUpdated: new Date(),
      updatedAt: new Date() 
    };
    this.storageTanks.set(id, updatedTank);
    return updatedTank;
  }

  async deleteStorageTank(id: number): Promise<boolean> {
    return this.storageTanks.delete(id);
  }

  // Bin Materials Management Methods
  async getAllBinMaterials(): Promise<BinMaterial[]> {
    return Array.from(this.binMaterials.values()).sort((a, b) => a.binName.localeCompare(b.binName));
  }

  async getBinMaterial(id: number): Promise<BinMaterial | undefined> {
    return this.binMaterials.get(id);
  }

  async createBinMaterial(insertBinMaterial: InsertBinMaterial): Promise<BinMaterial> {
    const id = this.currentBinMaterialId++;
    const binMaterial: BinMaterial = {
      id,
      ...insertBinMaterial,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.binMaterials.set(id, binMaterial);
    return binMaterial;
  }

  async updateBinMaterial(id: number, updates: UpdateBinMaterial): Promise<BinMaterial | undefined> {
    const binMaterial = this.binMaterials.get(id);
    if (!binMaterial) return undefined;
    
    const updatedBinMaterial = { 
      ...binMaterial, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.binMaterials.set(id, updatedBinMaterial);
    return updatedBinMaterial;
  }

  async deleteBinMaterial(id: number): Promise<boolean> {
    return this.binMaterials.delete(id);
  }
}

export const storage = new MemStorage();