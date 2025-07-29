import { type Facility, type InsertFacility, type Metric, type InsertMetric, type Alert, type InsertAlert, type DashboardWidget, type InsertDashboardWidget, type AdminConfig, type InsertAdminConfig, type Material, type InsertMaterial, type UpdateMaterial, type StorageBin, type InsertStorageBin, type UpdateStorageBin, type BinMaterial, type InsertBinMaterial, type UpdateBinMaterial, type ProductionOrder, type InsertProductionOrder, type UpdateProductionOrder, type RfidAsset, type InsertRfidAsset, type UpdateRfidAsset, type RfidLocationHistory, type InsertRfidLocationHistory, type RfidReader, type InsertRfidReader, type UpdateRfidReader, type WeighbridgeTransaction, type InsertWeighbridgeTransaction, type WeighbridgeQueue, type InsertWeighbridgeQueue, type WeighbridgeScale, type InsertWeighbridgeScale, type Truck, type InsertTruck, type UpdateTruck, type Driver, type InsertDriver, type UpdateDriver, type TruckAssignment, type InsertTruckAssignment, type TruckMaintenance, type InsertTruckMaintenance, type UpdateTruckMaintenance } from "@shared/schema";
import { DrizzleStorage } from "./storage-drizzle";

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
  
  // Storage Bins Management
  getAllStorageBins(): Promise<StorageBin[]>;
  getStorageBin(id: number): Promise<StorageBin | undefined>;
  createStorageBin(bin: InsertStorageBin): Promise<StorageBin>;
  updateStorageBin(id: number, updates: UpdateStorageBin): Promise<StorageBin | undefined>;
  deleteStorageBin(id: number): Promise<boolean>;
  
  // Bin Materials Assignment
  getAllBinMaterials(): Promise<(BinMaterial & { binCode: string; materialName: string; materialCode: string })[]>;
  getBinMaterial(id: number): Promise<BinMaterial | undefined>;
  createBinMaterial(assignment: InsertBinMaterial): Promise<BinMaterial>;
  updateBinMaterial(id: number, updates: UpdateBinMaterial): Promise<BinMaterial | undefined>;
  deleteBinMaterial(id: number): Promise<boolean>;
  
  // Production Orders Management
  getAllProductionOrders(): Promise<ProductionOrder[]>;
  getProductionOrder(id: number): Promise<ProductionOrder | undefined>;
  createProductionOrder(order: InsertProductionOrder): Promise<ProductionOrder>;
  updateProductionOrder(id: number, updates: UpdateProductionOrder): Promise<ProductionOrder | undefined>;
  deleteProductionOrder(id: number): Promise<boolean>;

  // RFID Asset Management
  getAllRfidAssets(): Promise<RfidAsset[]>;
  getRfidAsset(id: number): Promise<RfidAsset | undefined>;
  getRfidAssetByTag(rfidTag: string): Promise<RfidAsset | undefined>;
  createRfidAsset(asset: InsertRfidAsset): Promise<RfidAsset>;
  updateRfidAsset(id: number, updates: UpdateRfidAsset): Promise<RfidAsset | undefined>;
  deleteRfidAsset(id: number): Promise<boolean>;

  // RFID Location History
  getAssetLocationHistory(assetId: number): Promise<RfidLocationHistory[]>;
  createLocationHistory(history: InsertRfidLocationHistory): Promise<RfidLocationHistory>;

  // RFID Readers Management
  getAllRfidReaders(): Promise<RfidReader[]>;
  getRfidReader(id: number): Promise<RfidReader | undefined>;
  createRfidReader(reader: InsertRfidReader): Promise<RfidReader>;
  updateRfidReader(id: number, updates: UpdateRfidReader): Promise<RfidReader | undefined>;
  deleteRfidReader(id: number): Promise<boolean>;

  // Weighbridge Management
  getAllWeighbridgeTransactions(): Promise<WeighbridgeTransaction[]>;
  getWeighbridgeTransaction(id: number): Promise<WeighbridgeTransaction | undefined>;
  getTransactionByTicket(ticketNumber: string): Promise<WeighbridgeTransaction | undefined>;
  createWeighbridgeTransaction(transaction: InsertWeighbridgeTransaction): Promise<WeighbridgeTransaction>;
  updateWeighbridgeTransaction(id: number, updates: Partial<WeighbridgeTransaction>): Promise<WeighbridgeTransaction | undefined>;
  deleteWeighbridgeTransaction(id: number): Promise<boolean>;

  // Weighbridge Queue Management
  getAllWeighbridgeQueues(): Promise<WeighbridgeQueue[]>;
  getWeighbridgeQueue(id: number): Promise<WeighbridgeQueue | undefined>;
  createWeighbridgeQueue(queue: InsertWeighbridgeQueue): Promise<WeighbridgeQueue>;
  updateWeighbridgeQueue(id: number, updates: Partial<WeighbridgeQueue>): Promise<WeighbridgeQueue | undefined>;
  deleteWeighbridgeQueue(id: number): Promise<boolean>;

  // Weighbridge Scale Management
  getAllWeighbridgeScales(): Promise<WeighbridgeScale[]>;
  getWeighbridgeScale(id: number): Promise<WeighbridgeScale | undefined>;
  createWeighbridgeScale(scale: InsertWeighbridgeScale): Promise<WeighbridgeScale>;
  updateWeighbridgeScale(id: number, updates: Partial<WeighbridgeScale>): Promise<WeighbridgeScale | undefined>;
  deleteWeighbridgeScale(id: number): Promise<boolean>;

  // Truck Management
  getAllTrucks(): Promise<Truck[]>;
  getTruck(id: number): Promise<Truck | undefined>;
  getTruckByLicense(licensePlate: string): Promise<Truck | undefined>;
  createTruck(truck: InsertTruck): Promise<Truck>;
  updateTruck(id: number, updates: UpdateTruck): Promise<Truck | undefined>;
  deleteTruck(id: number): Promise<boolean>;

  // Driver Management
  getAllDrivers(): Promise<Driver[]>;
  getDriver(id: number): Promise<Driver | undefined>;
  getDriverByLicense(licenseNumber: string): Promise<Driver | undefined>;
  createDriver(driver: InsertDriver): Promise<Driver>;
  updateDriver(id: number, updates: UpdateDriver): Promise<Driver | undefined>;
  deleteDriver(id: number): Promise<boolean>;

  // Truck Assignment Management
  getAllTruckAssignments(): Promise<TruckAssignment[]>;
  getActiveTruckAssignments(): Promise<TruckAssignment[]>;
  getTruckAssignment(id: number): Promise<TruckAssignment | undefined>;
  createTruckAssignment(assignment: InsertTruckAssignment): Promise<TruckAssignment>;
  updateTruckAssignment(id: number, updates: Partial<TruckAssignment>): Promise<TruckAssignment | undefined>;
  deleteTruckAssignment(id: number): Promise<boolean>;

  // Truck Maintenance Management
  getAllTruckMaintenance(): Promise<TruckMaintenance[]>;
  getTruckMaintenance(id: number): Promise<TruckMaintenance | undefined>;
  getTruckMaintenanceByTruck(truckId: number): Promise<TruckMaintenance[]>;
  createTruckMaintenance(maintenance: InsertTruckMaintenance): Promise<TruckMaintenance>;
  updateTruckMaintenance(id: number, updates: UpdateTruckMaintenance): Promise<TruckMaintenance | undefined>;
  deleteTruckMaintenance(id: number): Promise<boolean>;
}

class MemStorage implements IStorage {
  private facilities: Map<number, Facility>;
  private metrics: Map<number, Metric>;
  private alerts: Map<number, Alert>;
  private dashboardWidgets: Map<number, DashboardWidget>;
  private adminConfigs: Map<number, AdminConfig>;
  private materials: Map<number, Material>;
  private storageBins: Map<number, StorageBin>;
  private binMaterials: Map<number, BinMaterial>;
  private productionOrders: Map<number, ProductionOrder>;
  private currentFacilityId: number;
  private currentMetricId: number;
  private currentAlertId: number;
  private currentWidgetId: number;
  private currentAdminConfigId: number;
  private currentMaterialId: number;
  private currentStorageBinId: number;
  private currentBinMaterialId: number;
  private currentProductionOrderId: number;
  private rfidAssets: Map<number, RfidAsset>;
  private rfidLocationHistory: Map<number, RfidLocationHistory>;
  private rfidReaders: Map<number, RfidReader>;
  private currentRfidAssetId: number;
  private currentRfidLocationHistoryId: number;
  private currentRfidReaderId: number;
  private weighbridgeTransactions: Map<number, WeighbridgeTransaction>;
  private weighbridgeQueues: Map<number, WeighbridgeQueue>;
  private weighbridgeScales: Map<number, WeighbridgeScale>;
  private currentWeighbridgeTransactionId: number;
  private currentWeighbridgeQueueId: number;
  private currentWeighbridgeScaleId: number;
  private trucks: Map<number, Truck>;
  private drivers: Map<number, Driver>;
  private truckAssignments: Map<number, TruckAssignment>;
  private truckMaintenance: Map<number, TruckMaintenance>;
  private currentTruckId: number;
  private currentDriverId: number;
  private currentTruckAssignmentId: number;
  private currentTruckMaintenanceId: number;

  constructor() {
    this.facilities = new Map();
    this.metrics = new Map();
    this.alerts = new Map();
    this.dashboardWidgets = new Map();
    this.adminConfigs = new Map();
    this.materials = new Map();
    this.storageBins = new Map();
    this.binMaterials = new Map();
    this.productionOrders = new Map();
    this.rfidAssets = new Map();
    this.rfidLocationHistory = new Map();
    this.rfidReaders = new Map();
    this.currentFacilityId = 1;
    this.currentMetricId = 1;
    this.currentAlertId = 1;
    this.currentWidgetId = 1;
    this.currentAdminConfigId = 1;
    this.currentMaterialId = 1;
    this.currentStorageBinId = 1;
    this.currentBinMaterialId = 1;
    this.currentProductionOrderId = 1;
    this.currentRfidAssetId = 1;
    this.currentRfidLocationHistoryId = 1;
    this.currentRfidReaderId = 1;
    this.weighbridgeTransactions = new Map();
    this.weighbridgeQueues = new Map();
    this.weighbridgeScales = new Map();
    this.currentWeighbridgeTransactionId = 1;
    this.currentWeighbridgeQueueId = 1;
    this.currentWeighbridgeScaleId = 1;
    this.trucks = new Map();
    this.drivers = new Map();
    this.truckAssignments = new Map();
    this.truckMaintenance = new Map();
    this.currentTruckId = 1;
    this.currentDriverId = 1;
    this.currentTruckAssignmentId = 1;
    this.currentTruckMaintenanceId = 1;
    
    // Initialize with mock data
    this.initializeMockData();
    this.initializeProductionOrderData();
    this.initializeRfidData();
    this.initializeWeighbridgeData();
    this.initializeTruckData();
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
        name: 'Corn',
        code: 'INM215',
        type: 'Raw Material',
        stock: 8500,
        unit: 'KG',
        cost: 1.25,
        reorderLevel: 5000,
        status: 'Low Stock',
        supplier: 'Farm Supply Co',
        description: 'Organic corn for filtration process'
      },
      {
        name: 'Wheat Feed',
        code: 'INM216',
        type: 'Raw Material',
        stock: 2300,
        unit: 'KG',
        cost: 12.8,
        reorderLevel: 3000,
        status: 'Critical',
        supplier: 'Farm Supply Co',
        description: 'Wheat feed for processing'
      },
      {
        name: 'Soybean',
        code: 'INM217',
        type: 'Raw Material',
        stock: 450,
        unit: 'KG',
        cost: 45.0,
        reorderLevel: 200,
        status: 'In Stock',
        supplier: 'Agricultural Corp',
        description: 'Soybean meal for processing'
      },
      {
        name: 'Barley',
        code: 'INM218',
        type: 'Raw Material',
        stock: 12000,
        unit: 'KG',
        cost: 8.2,
        reorderLevel: 8000,
        status: 'In Stock',
        supplier: 'Grain Supply Co',
        description: 'Barley for feed production'
      },
      {
        name: 'Rice Meal',
        code: 'INM219',
        type: 'Raw Material',
        stock: 5500,
        unit: 'KG',
        cost: 6.8,
        reorderLevel: 4000,
        status: 'In Stock',
        supplier: 'Rice Mills Ltd',
        description: 'Rice meal for animal feed'
      },
      {
        name: 'Mixed Feed',
        code: 'INM220',
        type: 'Finished Product',
        stock: 3200,
        unit: 'KG',
        cost: 15.5,
        reorderLevel: 2000,
        status: 'Low Stock',
        supplier: 'Feed Solutions Inc',
        description: 'Mixed feed formula'
      },
      {
        name: 'Oat Meal',
        code: 'INM221',
        type: 'Raw Material',
        stock: 7800,
        unit: 'KG',
        cost: 9.2,
        reorderLevel: 5000,
        status: 'In Stock',
        supplier: 'Oat Processors Ltd',
        description: 'Oat meal for feed processing'
      },
      {
        name: 'Sunflower Meal',
        code: 'INM222',
        type: 'Raw Material',
        stock: 4600,
        unit: 'KG',
        cost: 11.5,
        reorderLevel: 3000,
        status: 'In Stock',
        supplier: 'Sunflower Oil Co',
        description: 'Sunflower meal byproduct'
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

    // Initialize mock storage bins
    const mockBins = [
      { binCode: '101', binType: 'standard', capacity: 5000, warehouseZone: 'Zone A', aisle: 'A1', row: '1', shelf: '1' },
      { binCode: '102', binType: 'standard', capacity: 5000, warehouseZone: 'Zone A', aisle: 'A1', row: '1', shelf: '2' },
      { binCode: '103', binType: 'bulk', capacity: 10000, warehouseZone: 'Zone B', aisle: 'B1', row: '1', shelf: '1' },
      { binCode: '104', binType: 'standard', capacity: 5000, warehouseZone: 'Zone A', aisle: 'A2', row: '1', shelf: '1' },
      { binCode: '105', binType: 'refrigerated', capacity: 3000, warehouseZone: 'Zone C', aisle: 'C1', row: '1', shelf: '1' },
      { binCode: '106', binType: 'hazmat', capacity: 2000, warehouseZone: 'Zone D', aisle: 'D1', row: '1', shelf: '1' },
      { binCode: '107', binType: 'standard', capacity: 5000, warehouseZone: 'Zone A', aisle: 'A2', row: '1', shelf: '2' },
      { binCode: '108', binType: 'bulk', capacity: 8000, warehouseZone: 'Zone B', aisle: 'B2', row: '1', shelf: '1' }
    ];

    mockBins.forEach(bin => {
      const id = this.currentStorageBinId++;
      this.storageBins.set(id, {
        id,
        ...bin,
        currentOccupancy: 0,
        isActive: true,
        temperatureControlled: bin.binType === 'refrigerated',
        hazmatCertified: bin.binType === 'hazmat',
        maxWeight: bin.capacity * 0.8,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    // Initialize bin material assignments
    const mockBinMaterials = [
      { binId: 1, materialId: 2, hrActive: true, lockActive: false },
      { binId: 2, materialId: 3, hrActive: true, lockActive: true },
      { binId: 3, materialId: 4, hrActive: false, lockActive: false },
      { binId: 4, materialId: 5, hrActive: true, lockActive: false },
      { binId: 5, materialId: 6, hrActive: true, lockActive: true },
      { binId: 6, materialId: 7, hrActive: false, lockActive: false },
      { binId: 7, materialId: 8, hrActive: true, lockActive: false },
      { binId: 8, materialId: 9, hrActive: true, lockActive: true }
    ];

    mockBinMaterials.forEach(assignment => {
      const id = this.currentBinMaterialId++;
      this.binMaterials.set(id, {
        id,
        ...assignment,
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

  // Production Orders Implementation
  async getAllProductionOrders(): Promise<ProductionOrder[]> {
    return Array.from(this.productionOrders.values());
  }

  async getProductionOrder(id: number): Promise<ProductionOrder | undefined> {
    return this.productionOrders.get(id);
  }

  async createProductionOrder(insertOrder: InsertProductionOrder): Promise<ProductionOrder> {
    const id = this.currentProductionOrderId++;
    const order: ProductionOrder = {
      id,
      ...insertOrder,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.productionOrders.set(id, order);
    return order;
  }

  async updateProductionOrder(id: number, updates: UpdateProductionOrder): Promise<ProductionOrder | undefined> {
    const order = this.productionOrders.get(id);
    if (!order) return undefined;

    const updatedOrder = { 
      ...order, 
      ...updates, 
      updatedAt: new Date() 
    };
    this.productionOrders.set(id, updatedOrder);
    return updatedOrder;
  }

  async deleteProductionOrder(id: number): Promise<boolean> {
    return this.productionOrders.delete(id);
  }

  private initializeProductionOrderData() {
    const mockOrders = [
      {
        orderNumber: "PO-2025-001",
        productionLine: "Production Line 1",
        productName: "Premium Feed Mix A",
        targetQuantity: 5000,
        unit: "kg",
        currentQuantity: 2800,
        progress: 56,
        status: "running",
        priority: "high",
        estimatedDuration: 180,
        actualDuration: 102,
        startTime: new Date(Date.now() - 102 * 60 * 1000), // Started 102 minutes ago
      },
      {
        orderNumber: "PO-2025-002",
        productionLine: "Production Line 2",
        productName: "Protein Blend Special",
        targetQuantity: 3200,
        unit: "kg",
        currentQuantity: 3200,
        progress: 100,
        status: "completed",
        priority: "normal",
        estimatedDuration: 150,
        actualDuration: 145,
        startTime: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        endTime: new Date(Date.now() - 2.5 * 60 * 60 * 1000), // Completed 2.5 hours ago
      },
      {
        orderNumber: "PO-2025-003",
        productionLine: "Production Line 3",
        productName: "Grain Meal Standard",
        targetQuantity: 8000,
        unit: "kg",
        currentQuantity: 0,
        progress: 0,
        status: "queued",
        priority: "normal",
        estimatedDuration: 240,
      },
      {
        orderNumber: "PO-2025-004",
        productionLine: "Production Line 1",
        productName: "Vitamin Supplement Mix",
        targetQuantity: 1000,
        unit: "kg",
        currentQuantity: 450,
        progress: 45,
        status: "paused",
        priority: "urgent",
        estimatedDuration: 90,
        actualDuration: 40,
        startTime: new Date(Date.now() - 40 * 60 * 1000), // Started 40 minutes ago
      },
      {
        orderNumber: "PO-2025-005",
        productionLine: "Production Line 2",
        productName: "Feed Mix B Economy",
        targetQuantity: 6500,
        unit: "kg",
        currentQuantity: 0,
        progress: 0,
        status: "queued",
        priority: "low",
        estimatedDuration: 200,
      },
    ];

    mockOrders.forEach(order => {
      const id = this.currentProductionOrderId++;
      this.productionOrders.set(id, {
        id,
        ...order,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });
  }

  // RFID Asset Management
  async getAllRfidAssets(): Promise<RfidAsset[]> {
    return Array.from(this.rfidAssets.values());
  }

  async getRfidAsset(id: number): Promise<RfidAsset | undefined> {
    return this.rfidAssets.get(id);
  }

  async getRfidAssetByTag(rfidTag: string): Promise<RfidAsset | undefined> {
    return Array.from(this.rfidAssets.values()).find(asset => asset.rfidTag === rfidTag);
  }

  async createRfidAsset(assetData: InsertRfidAsset): Promise<RfidAsset> {
    const id = this.currentRfidAssetId++;
    const asset: RfidAsset = {
      id,
      ...assetData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.rfidAssets.set(id, asset);
    return asset;
  }

  async updateRfidAsset(id: number, updates: UpdateRfidAsset): Promise<RfidAsset | undefined> {
    const asset = this.rfidAssets.get(id);
    if (!asset) return undefined;

    const updatedAsset: RfidAsset = {
      ...asset,
      ...updates,
      updatedAt: new Date(),
    };
    this.rfidAssets.set(id, updatedAsset);
    return updatedAsset;
  }

  async deleteRfidAsset(id: number): Promise<boolean> {
    return this.rfidAssets.delete(id);
  }

  // RFID Location History
  async getAssetLocationHistory(assetId: number): Promise<RfidLocationHistory[]> {
    return Array.from(this.rfidLocationHistory.values())
      .filter(history => history.rfidAssetId === assetId)
      .sort((a, b) => new Date(b.timestamp!).getTime() - new Date(a.timestamp!).getTime());
  }

  async createLocationHistory(historyData: InsertRfidLocationHistory): Promise<RfidLocationHistory> {
    const id = this.currentRfidLocationHistoryId++;
    const history: RfidLocationHistory = {
      id,
      ...historyData,
      timestamp: new Date(),
    };
    this.rfidLocationHistory.set(id, history);
    return history;
  }

  // RFID Readers Management
  async getAllRfidReaders(): Promise<RfidReader[]> {
    return Array.from(this.rfidReaders.values());
  }

  async getRfidReader(id: number): Promise<RfidReader | undefined> {
    return this.rfidReaders.get(id);
  }

  async createRfidReader(readerData: InsertRfidReader): Promise<RfidReader> {
    const id = this.currentRfidReaderId++;
    const reader: RfidReader = {
      id,
      ...readerData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.rfidReaders.set(id, reader);
    return reader;
  }

  async updateRfidReader(id: number, updates: UpdateRfidReader): Promise<RfidReader | undefined> {
    const reader = this.rfidReaders.get(id);
    if (!reader) return undefined;

    const updatedReader: RfidReader = {
      ...reader,
      ...updates,
      updatedAt: new Date(),
    };
    this.rfidReaders.set(id, updatedReader);
    return updatedReader;
  }

  async deleteRfidReader(id: number): Promise<boolean> {
    return this.rfidReaders.delete(id);
  }

  private initializeRfidData() {
    // Initialize RFID Assets
    const mockAssets = [
      {
        rfidTag: "RFID-MTR-001",
        assetType: "material_batch",
        assetName: "Premium Feed Mix A - Batch #001",
        assetCode: "MTR-PFA-001",
        currentLocation: "Production Line 1 - Mixing Station",
        zone: "production",
        status: "active",
        materialId: 1,
        productionOrderId: 1,
        weight: 2800,
        quantity: 2800,
        unit: "kg",
        temperature: 22.5,
        humidity: 45,
        batteryLevel: 87,
        lastSeen: new Date(Date.now() - 2 * 60 * 1000),
      },
      {
        rfidTag: "RFID-CNT-002",
        assetType: "container",
        assetName: "Industrial Container #C-2024-45",
        assetCode: "CNT-2024-45",
        currentLocation: "Storage Zone B - Silo 3",
        zone: "storage",
        status: "active",
        materialId: 2,
        productionOrderId: null,
        weight: 1200,
        quantity: 1200,
        unit: "kg",
        temperature: 18.2,
        humidity: 38,
        batteryLevel: 74,
        lastSeen: new Date(Date.now() - 5 * 60 * 1000),
      },
      {
        rfidTag: "RFID-PLT-003",
        assetType: "pallet",
        assetName: "Shipping Pallet #P-789",
        assetCode: "PLT-789",
        currentLocation: "Shipping Dock A",
        zone: "shipping",
        status: "active",
        materialId: null,
        productionOrderId: 2,
        weight: 850,
        quantity: 850,
        unit: "kg",
        temperature: 20.1,
        humidity: 42,
        batteryLevel: 91,
        lastSeen: new Date(Date.now() - 1 * 60 * 1000),
      },
      {
        rfidTag: "RFID-EQP-004",
        assetType: "equipment",
        assetName: "Mobile Conveyor Unit #MCU-12",
        assetCode: "EQP-MCU-12",
        currentLocation: "Maintenance Bay 2",
        zone: "maintenance",
        status: "maintenance",
        materialId: null,
        productionOrderId: null,
        weight: 0,
        quantity: 0,
        unit: "unit",
        temperature: 24.8,
        humidity: 50,
        batteryLevel: 23,
        lastSeen: new Date(Date.now() - 15 * 60 * 1000),
      },
      {
        rfidTag: "RFID-MTR-005",
        assetType: "material_batch",
        assetName: "Vitamin Supplement Mix - Batch #003",
        assetCode: "MTR-VSM-003",
        currentLocation: "Production Line 1 - Dosing Station",
        zone: "production",
        status: "active",
        materialId: 3,
        productionOrderId: 4,
        weight: 450,
        quantity: 450,
        unit: "kg",
        temperature: 21.7,
        humidity: 44,
        batteryLevel: 95,
        lastSeen: new Date(Date.now() - 30 * 1000),
      },
    ];

    mockAssets.forEach(asset => {
      const id = this.currentRfidAssetId++;
      this.rfidAssets.set(id, {
        id,
        ...asset,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });

    // Initialize RFID Readers
    const mockReaders = [
      {
        readerId: "RDR-001",
        readerName: "Production Line 1 - Entry",
        location: "Production Line 1 Entry Gate",
        zone: "production",
        readerType: "portal",
        frequency: "860-960MHz",
        range: 5.0,
        status: "online",
        lastPing: new Date(Date.now() - 30 * 1000),
        ipAddress: "192.168.1.101",
        firmware: "v2.4.1",
        isActive: true,
      },
      {
        readerId: "RDR-002",
        readerName: "Storage Zone A",
        location: "Storage Zone A Central",
        zone: "storage",
        readerType: "fixed",
        frequency: "860-960MHz",
        range: 8.0,
        status: "online",
        lastPing: new Date(Date.now() - 45 * 1000),
        ipAddress: "192.168.1.102",
        firmware: "v2.4.1",
        isActive: true,
      },
      {
        readerId: "RDR-003",
        readerName: "Storage Zone B",
        location: "Storage Zone B Central",
        zone: "storage",
        readerType: "fixed",
        frequency: "860-960MHz",
        range: 8.0,
        status: "offline",
        lastPing: new Date(Date.now() - 15 * 60 * 1000),
        ipAddress: "192.168.1.103",
        firmware: "v2.3.8",
        isActive: true,
      },
      {
        readerId: "RDR-004",
        readerName: "Shipping Dock A",
        location: "Shipping Dock A Gate",
        zone: "shipping",
        readerType: "portal",
        frequency: "860-960MHz",
        range: 6.0,
        status: "online",
        lastPing: new Date(Date.now() - 1 * 60 * 1000),
        ipAddress: "192.168.1.104",
        firmware: "v2.4.1",
        isActive: true,
      },
      {
        readerId: "RDR-005",
        readerName: "Maintenance Bay",
        location: "Maintenance Bay Central",
        zone: "maintenance",
        readerType: "handheld",
        frequency: "13.56MHz",
        range: 0.3,
        status: "online",
        lastPing: new Date(Date.now() - 2 * 60 * 1000),
        ipAddress: "192.168.1.105",
        firmware: "v1.8.2",
        isActive: true,
      },
      {
        readerId: "RDR-006",
        readerName: "Receiving Dock",
        location: "Receiving Dock Gate",
        zone: "receiving",
        readerType: "portal",
        frequency: "860-960MHz",
        range: 5.5,
        status: "online",
        lastPing: new Date(Date.now() - 1 * 60 * 1000),
        ipAddress: "192.168.1.106",
        firmware: "v2.4.1",
        isActive: true,
      },
    ];

    mockReaders.forEach(reader => {
      const id = this.currentRfidReaderId++;
      this.rfidReaders.set(id, {
        id,
        ...reader,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    });
  }

  // Weighbridge Management Implementation
  async getAllWeighbridgeTransactions(): Promise<WeighbridgeTransaction[]> {
    return Array.from(this.weighbridgeTransactions.values());
  }

  async getWeighbridgeTransaction(id: number): Promise<WeighbridgeTransaction | undefined> {
    return this.weighbridgeTransactions.get(id);
  }

  async getTransactionByTicket(ticketNumber: string): Promise<WeighbridgeTransaction | undefined> {
    return Array.from(this.weighbridgeTransactions.values()).find(t => t.ticketNumber === ticketNumber);
  }

  async createWeighbridgeTransaction(transaction: InsertWeighbridgeTransaction): Promise<WeighbridgeTransaction> {
    const id = this.currentWeighbridgeTransactionId++;
    const newTransaction: WeighbridgeTransaction = {
      id,
      ...transaction,
      createdAt: new Date(),
      completedAt: null,
    };
    this.weighbridgeTransactions.set(id, newTransaction);
    return newTransaction;
  }

  async updateWeighbridgeTransaction(id: number, updates: Partial<WeighbridgeTransaction>): Promise<WeighbridgeTransaction | undefined> {
    const transaction = this.weighbridgeTransactions.get(id);
    if (!transaction) return undefined;
    
    const updatedTransaction = { ...transaction, ...updates };
    this.weighbridgeTransactions.set(id, updatedTransaction);
    return updatedTransaction;
  }

  async deleteWeighbridgeTransaction(id: number): Promise<boolean> {
    return this.weighbridgeTransactions.delete(id);
  }

  // Weighbridge Queue Management
  async getAllWeighbridgeQueues(): Promise<WeighbridgeQueue[]> {
    return Array.from(this.weighbridgeQueues.values()).sort((a, b) => a.queuePosition - b.queuePosition);
  }

  async getWeighbridgeQueue(id: number): Promise<WeighbridgeQueue | undefined> {
    return this.weighbridgeQueues.get(id);
  }

  async createWeighbridgeQueue(queue: InsertWeighbridgeQueue): Promise<WeighbridgeQueue> {
    const id = this.currentWeighbridgeQueueId++;
    const newQueue: WeighbridgeQueue = {
      id,
      ...queue,
      waitStartTime: new Date(),
    };
    this.weighbridgeQueues.set(id, newQueue);
    return newQueue;
  }

  async updateWeighbridgeQueue(id: number, updates: Partial<WeighbridgeQueue>): Promise<WeighbridgeQueue | undefined> {
    const queue = this.weighbridgeQueues.get(id);
    if (!queue) return undefined;
    
    const updatedQueue = { ...queue, ...updates };
    this.weighbridgeQueues.set(id, updatedQueue);
    return updatedQueue;
  }

  async deleteWeighbridgeQueue(id: number): Promise<boolean> {
    return this.weighbridgeQueues.delete(id);
  }

  // Weighbridge Scale Management
  async getAllWeighbridgeScales(): Promise<WeighbridgeScale[]> {
    return Array.from(this.weighbridgeScales.values());
  }

  async getWeighbridgeScale(id: number): Promise<WeighbridgeScale | undefined> {
    return this.weighbridgeScales.get(id);
  }

  async createWeighbridgeScale(scale: InsertWeighbridgeScale): Promise<WeighbridgeScale> {
    const id = this.currentWeighbridgeScaleId++;
    const newScale: WeighbridgeScale = {
      id,
      ...scale,
    };
    this.weighbridgeScales.set(id, newScale);
    return newScale;
  }

  async updateWeighbridgeScale(id: number, updates: Partial<WeighbridgeScale>): Promise<WeighbridgeScale | undefined> {
    const scale = this.weighbridgeScales.get(id);
    if (!scale) return undefined;
    
    const updatedScale = { ...scale, ...updates };
    this.weighbridgeScales.set(id, updatedScale);
    return updatedScale;
  }

  async deleteWeighbridgeScale(id: number): Promise<boolean> {
    return this.weighbridgeScales.delete(id);
  }

  private initializeWeighbridgeData() {
    // Initialize Weighbridge Scales
    const scales: InsertWeighbridgeScale[] = [
      {
        scaleName: "Main Weighbridge - North Gate",
        scaleId: "WB-001",
        location: "North Entrance",
        capacity: 80,
        accuracy: 10,
        status: "operational",
        currentWeight: 0,
        isOccupied: false,
        operatorId: "OP001",
        lastCalibration: new Date('2025-07-20'),
        nextCalibration: new Date('2025-08-20')
      },
      {
        scaleName: "Secondary Weighbridge - South Gate",
        scaleId: "WB-002", 
        location: "South Entrance",
        capacity: 60,
        accuracy: 10,
        status: "operational",
        currentWeight: 0,
        isOccupied: false,
        operatorId: "OP002",
        lastCalibration: new Date('2025-07-15'),
        nextCalibration: new Date('2025-08-15')
      },
      {
        scaleName: "Raw Material Weighbridge",
        scaleId: "WB-003",
        location: "Raw Material Yard",
        capacity: 100,
        accuracy: 20,
        status: "maintenance",
        currentWeight: 0,
        isOccupied: false,
        operatorId: null,
        lastCalibration: new Date('2025-07-10'),
        nextCalibration: new Date('2025-08-10')
      }
    ];

    scales.forEach(scale => {
      const id = this.currentWeighbridgeScaleId++;
      this.weighbridgeScales.set(id, { id, ...scale });
    });

    // Initialize Sample Transactions
    const transactions: InsertWeighbridgeTransaction[] = [
      {
        ticketNumber: "TKT-2025-001",
        truckLicensePlate: "ABC-1234",
        driverName: "Ahmed Al-Rashid",
        driverLicense: "DL123456789",
        materialType: "Raw Material - Limestone",
        supplier: "Al-Jawhara Quarries",
        customer: "Hercules Factory",
        grossWeight: 45.2,
        tareWeight: 12.8,
        netWeight: 32.4,
        firstWeighTime: new Date('2025-07-29T08:15:00'),
        secondWeighTime: new Date('2025-07-29T08:45:00'),
        status: "completed",
        transactionType: "inbound",
        weighbridgeOperator: "Mohammad Hassan",
        remarks: "Quality approved, material stored in Bin A-15"
      },
      {
        ticketNumber: "TKT-2025-002",
        truckLicensePlate: "XYZ-5678",
        driverName: "Khalid Al-Mansouri",
        driverLicense: "DL987654321",
        materialType: "Finished Product - Cement",
        supplier: "Hercules Factory",
        customer: "Al-Birr Construction",
        grossWeight: 52.6,
        tareWeight: 14.2,
        netWeight: 38.4,
        firstWeighTime: new Date('2025-07-29T09:30:00'),
        secondWeighTime: null,
        status: "in_progress",
        transactionType: "outbound",
        weighbridgeOperator: "Fatima Al-Zahra",
        remarks: "Awaiting second weigh after loading"
      }
    ];

    transactions.forEach(transaction => {
      const id = this.currentWeighbridgeTransactionId++;
      this.weighbridgeTransactions.set(id, { 
        id, 
        ...transaction, 
        createdAt: new Date(), 
        completedAt: transaction.status === 'completed' ? new Date() : null 
      });
    });

    // Initialize Current Queue
    const queues: InsertWeighbridgeQueue[] = [
      {
        truckLicensePlate: "DEF-9012",
        driverName: "Saeed Al-Harbi",
        materialType: "Sand",
        transactionType: "inbound",
        priority: "high",
        estimatedWeight: 28.5,
        queuePosition: 1,
        status: "waiting"
      },
      {
        truckLicensePlate: "GHI-3456",
        driverName: "Omar Al-Dosari",
        materialType: "Cement",
        transactionType: "outbound",
        priority: "normal",
        estimatedWeight: 35.0,
        queuePosition: 2,
        status: "waiting"
      },
      {
        truckLicensePlate: "JKL-7890",
        driverName: "Ali Al-Shehri",
        materialType: "Gravel",
        transactionType: "inbound",
        priority: "urgent",
        estimatedWeight: 42.0,
        queuePosition: 3,
        status: "called"
      }
    ];

    queues.forEach(queue => {
      const id = this.currentWeighbridgeQueueId++;
      this.weighbridgeQueues.set(id, { id, ...queue, waitStartTime: new Date() });
    });
  }

  // Truck Management Implementation
  async getAllTrucks(): Promise<Truck[]> {
    return Array.from(this.trucks.values());
  }

  async getTruck(id: number): Promise<Truck | undefined> {
    return this.trucks.get(id);
  }

  async getTruckByLicense(licensePlate: string): Promise<Truck | undefined> {
    return Array.from(this.trucks.values()).find(t => t.licensePlate === licensePlate);
  }

  async createTruck(truck: InsertTruck): Promise<Truck> {
    const id = this.currentTruckId++;
    const newTruck: Truck = {
      id,
      ...truck,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.trucks.set(id, newTruck);
    return newTruck;
  }

  async updateTruck(id: number, updates: UpdateTruck): Promise<Truck | undefined> {
    const truck = this.trucks.get(id);
    if (!truck) return undefined;
    
    const updatedTruck = { ...truck, ...updates, updatedAt: new Date() };
    this.trucks.set(id, updatedTruck);
    return updatedTruck;
  }

  async deleteTruck(id: number): Promise<boolean> {
    return this.trucks.delete(id);
  }

  // Driver Management Implementation
  async getAllDrivers(): Promise<Driver[]> {
    return Array.from(this.drivers.values());
  }

  async getDriver(id: number): Promise<Driver | undefined> {
    return this.drivers.get(id);
  }

  async getDriverByLicense(licenseNumber: string): Promise<Driver | undefined> {
    return Array.from(this.drivers.values()).find(d => d.licenseNumber === licenseNumber);
  }

  async createDriver(driver: InsertDriver): Promise<Driver> {
    const id = this.currentDriverId++;
    const newDriver: Driver = {
      id,
      ...driver,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.drivers.set(id, newDriver);
    return newDriver;
  }

  async updateDriver(id: number, updates: UpdateDriver): Promise<Driver | undefined> {
    const driver = this.drivers.get(id);
    if (!driver) return undefined;
    
    const updatedDriver = { ...driver, ...updates, updatedAt: new Date() };
    this.drivers.set(id, updatedDriver);
    return updatedDriver;
  }

  async deleteDriver(id: number): Promise<boolean> {
    return this.drivers.delete(id);
  }

  // Truck Assignment Management Implementation
  async getAllTruckAssignments(): Promise<TruckAssignment[]> {
    return Array.from(this.truckAssignments.values());
  }

  async getActiveTruckAssignments(): Promise<TruckAssignment[]> {
    return Array.from(this.truckAssignments.values()).filter(a => a.isActive);
  }

  async getTruckAssignment(id: number): Promise<TruckAssignment | undefined> {
    return this.truckAssignments.get(id);
  }

  async createTruckAssignment(assignment: InsertTruckAssignment): Promise<TruckAssignment> {
    const id = this.currentTruckAssignmentId++;
    const newAssignment: TruckAssignment = {
      id,
      ...assignment,
      createdAt: new Date(),
    };
    this.truckAssignments.set(id, newAssignment);
    return newAssignment;
  }

  async updateTruckAssignment(id: number, updates: Partial<TruckAssignment>): Promise<TruckAssignment | undefined> {
    const assignment = this.truckAssignments.get(id);
    if (!assignment) return undefined;
    
    const updatedAssignment = { ...assignment, ...updates };
    this.truckAssignments.set(id, updatedAssignment);
    return updatedAssignment;
  }

  async deleteTruckAssignment(id: number): Promise<boolean> {
    return this.truckAssignments.delete(id);
  }

  // Truck Maintenance Management Implementation
  async getAllTruckMaintenance(): Promise<TruckMaintenance[]> {
    return Array.from(this.truckMaintenance.values());
  }

  async getTruckMaintenance(id: number): Promise<TruckMaintenance | undefined> {
    return this.truckMaintenance.get(id);
  }

  async getTruckMaintenanceByTruck(truckId: number): Promise<TruckMaintenance[]> {
    return Array.from(this.truckMaintenance.values()).filter(m => m.truckId === truckId);
  }

  async createTruckMaintenance(maintenance: InsertTruckMaintenance): Promise<TruckMaintenance> {
    const id = this.currentTruckMaintenanceId++;
    const newMaintenance: TruckMaintenance = {
      id,
      ...maintenance,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.truckMaintenance.set(id, newMaintenance);
    return newMaintenance;
  }

  async updateTruckMaintenance(id: number, updates: UpdateTruckMaintenance): Promise<TruckMaintenance | undefined> {
    const maintenance = this.truckMaintenance.get(id);
    if (!maintenance) return undefined;
    
    const updatedMaintenance = { ...maintenance, ...updates, updatedAt: new Date() };
    this.truckMaintenance.set(id, updatedMaintenance);
    return updatedMaintenance;
  }

  async deleteTruckMaintenance(id: number): Promise<boolean> {
    return this.truckMaintenance.delete(id);
  }

  private initializeTruckData() {
    // Initialize Trucks
    const trucksData: InsertTruck[] = [
      {
        licensePlate: "ABC-1234",
        make: "Mercedes",
        model: "Actros 3336",
        year: 2020,
        tareWeight: 12.8,
        maxCapacity: 25,
        ownerCompany: "Al-Jawhara Quarries",
        contactNumber: "+966501234567",
        status: "active",
        lastInspection: new Date('2025-06-15'),
        nextInspection: new Date('2025-12-15'),
        insuranceExpiry: new Date('2025-11-30'),
        remarks: "Heavy duty cement truck, excellent condition"
      },
      {
        licensePlate: "XYZ-5678",
        make: "Volvo",
        model: "FH16 540",
        year: 2019,
        tareWeight: 14.2,
        maxCapacity: 30,
        ownerCompany: "Hercules Factory",
        contactNumber: "+966507654321",
        status: "active",
        lastInspection: new Date('2025-05-20'),
        nextInspection: new Date('2025-11-20'),
        insuranceExpiry: new Date('2025-10-15'),
        remarks: "Company owned transport vehicle"
      },
      {
        licensePlate: "DEF-9012",
        make: "Scania",
        model: "R 450",
        year: 2021,
        tareWeight: 13.5,
        maxCapacity: 28,
        ownerCompany: "Desert Transport LLC",
        contactNumber: "+966509876543",
        status: "active",
        lastInspection: new Date('2025-07-01'),
        nextInspection: new Date('2026-01-01'),
        insuranceExpiry: new Date('2026-03-15'),
        remarks: "Specialized sand transport"
      },
      {
        licensePlate: "GHI-3456",
        make: "MAN",
        model: "TGX 35.480",
        year: 2018,
        tareWeight: 15.1,
        maxCapacity: 26,
        ownerCompany: "Al-Birr Construction",
        contactNumber: "+966502468135",
        status: "maintenance",
        lastInspection: new Date('2025-04-10'),
        nextInspection: new Date('2025-10-10'),
        insuranceExpiry: new Date('2025-12-31'),
        remarks: "Currently undergoing scheduled maintenance"
      }
    ];

    trucksData.forEach(truck => {
      const id = this.currentTruckId++;
      this.trucks.set(id, { 
        id, 
        ...truck, 
        registrationDate: new Date('2024-01-15'),
        createdAt: new Date(), 
        updatedAt: new Date() 
      });
    });

    // Initialize Drivers
    const driversData: InsertDriver[] = [
      {
        driverName: "Ahmed Al-Rashid",
        licenseNumber: "DL123456789",
        nationalId: "1234567890",
        phoneNumber: "+966551234567",
        email: "ahmed.alrashid@email.com",
        company: "Al-Jawhara Quarries",
        licenseType: "Heavy Vehicle",
        licenseExpiry: new Date('2026-08-15'),
        status: "active",
        emergencyContact: "+966554321098",
        emergencyContactName: "Fatima Al-Rashid",
        address: "Riyadh, King Fahd District",
        dateOfBirth: new Date('1985-03-20'),
        lastMedicalCheckup: new Date('2025-01-15'),
        nextMedicalCheckup: new Date('2026-01-15')
      },
      {
        driverName: "Khalid Al-Mansouri",
        licenseNumber: "DL987654321",
        nationalId: "0987654321",
        phoneNumber: "+966557654321",
        email: "khalid.mansouri@hercules.sa",
        company: "Hercules Factory",
        licenseType: "Heavy Vehicle",
        licenseExpiry: new Date('2025-12-30'),
        status: "active",
        emergencyContact: "+966556789012",
        emergencyContactName: "Mohammed Al-Mansouri",
        address: "Jeddah, Al-Hamra District",
        dateOfBirth: new Date('1982-07-10'),
        lastMedicalCheckup: new Date('2024-12-01'),
        nextMedicalCheckup: new Date('2025-12-01')
      },
      {
        driverName: "Saeed Al-Harbi",
        licenseNumber: "DL456789123",
        nationalId: "4567891234",
        phoneNumber: "+966559876543",
        company: "Desert Transport LLC",
        licenseType: "Heavy Vehicle",
        licenseExpiry: new Date('2026-05-20'),
        status: "active",
        emergencyContact: "+966551234567",
        emergencyContactName: "Nora Al-Harbi",
        address: "Dammam, Al-Faisaliyah District",
        dateOfBirth: new Date('1988-11-25'),
        lastMedicalCheckup: new Date('2025-06-01'),
        nextMedicalCheckup: new Date('2026-06-01')
      },
      {
        driverName: "Omar Al-Dosari",
        licenseNumber: "DL789123456",
        nationalId: "7891234567",
        phoneNumber: "+966552468135",
        company: "Al-Birr Construction",
        licenseType: "Heavy Vehicle",
        licenseExpiry: new Date('2025-09-15'),
        status: "active",
        emergencyContact: "+966559876543",
        emergencyContactName: "Aisha Al-Dosari",
        address: "Mecca, Ajyad District",
        dateOfBirth: new Date('1984-01-08'),
        lastMedicalCheckup: new Date('2025-03-15'),
        nextMedicalCheckup: new Date('2026-03-15')
      }
    ];

    driversData.forEach(driver => {
      const id = this.currentDriverId++;
      this.drivers.set(id, { 
        id, 
        ...driver, 
        registrationDate: new Date('2024-01-01'),
        createdAt: new Date(), 
        updatedAt: new Date() 
      });
    });

    // Initialize Truck Assignments (linking trucks to drivers)
    const assignments: InsertTruckAssignment[] = [
      { truckId: 1, driverId: 1, isActive: true, remarks: "Primary driver assignment" },
      { truckId: 2, driverId: 2, isActive: true, remarks: "Company truck assignment" },
      { truckId: 3, driverId: 3, isActive: true, remarks: "Regular route assignment" },
      { truckId: 4, driverId: 4, isActive: false, remarks: "Temporary assignment - truck in maintenance" }
    ];

    assignments.forEach(assignment => {
      const id = this.currentTruckAssignmentId++;
      this.truckAssignments.set(id, { 
        id, 
        ...assignment, 
        assignedDate: new Date('2024-01-15'),
        createdAt: new Date() 
      });
    });

    // Initialize Truck Maintenance Records
    const maintenanceRecords: InsertTruckMaintenance[] = [
      {
        truckId: 1,
        maintenanceType: "scheduled",
        description: "Regular 6-month service and inspection",
        scheduledDate: new Date('2025-08-15'),
        status: "scheduled",
        cost: 2500,
        serviceProvider: "Mercedes Service Center",
        remarks: "Routine maintenance including oil change, filter replacement"
      },
      {
        truckId: 4,
        maintenanceType: "repair",
        description: "Engine cooling system repair",
        scheduledDate: new Date('2025-07-28'),
        completedDate: new Date('2025-07-29'),
        status: "in_progress",
        cost: 4800,
        serviceProvider: "Al-Riyadh Heavy Vehicle Service",
        mechanicName: "Hassan Al-Ahmed",
        partsReplaced: "Radiator, Water pump, Coolant hoses",
        mileage: 145000,
        remarks: "Cooling system overhaul due to overheating issues"
      },
      {
        truckId: 2,
        maintenanceType: "inspection",
        description: "Annual safety inspection",
        scheduledDate: new Date('2025-11-20'),
        status: "scheduled",
        serviceProvider: "SASO Inspection Center",
        remarks: "Mandatory annual vehicle inspection"
      }
    ];

    maintenanceRecords.forEach(maintenance => {
      const id = this.currentTruckMaintenanceId++;
      this.truckMaintenance.set(id, { 
        id, 
        ...maintenance, 
        createdAt: new Date(), 
        updatedAt: new Date() 
      });
    });
  }
}

// Use DrizzleStorage for PostgreSQL database integration
export const storage = new DrizzleStorage();