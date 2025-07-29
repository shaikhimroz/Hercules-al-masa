import { eq, desc } from "drizzle-orm";
import { db, schema } from "./db";
import type {
  Facility, InsertFacility, Metric, InsertMetric, Alert, InsertAlert,
  DashboardWidget, InsertDashboardWidget, AdminConfig, InsertAdminConfig,
  Material, InsertMaterial, UpdateMaterial, StorageBin, InsertStorageBin, UpdateStorageBin,
  BinMaterial, InsertBinMaterial, UpdateBinMaterial,
  ProductionOrder, InsertProductionOrder, UpdateProductionOrder,
  RfidAsset, InsertRfidAsset, UpdateRfidAsset,
  RfidLocationHistory, InsertRfidLocationHistory,
  RfidReader, InsertRfidReader, UpdateRfidReader,
  WeighbridgeTransaction, InsertWeighbridgeTransaction,
  WeighbridgeQueue, InsertWeighbridgeQueue,
  WeighbridgeScale, InsertWeighbridgeScale,
  Truck, InsertTruck, UpdateTruck,
  Driver, InsertDriver, UpdateDriver,
  TruckAssignment, InsertTruckAssignment,
  TruckMaintenance, InsertTruckMaintenance, UpdateTruckMaintenance,
  Equipment, InsertEquipment, UpdateEquipment,
  SensorData, InsertSensorData,
  FailurePrediction, InsertFailurePrediction, UpdateFailurePrediction,
  MaintenanceWorkOrder, InsertMaintenanceWorkOrder, UpdateMaintenanceWorkOrder,
  MaintenanceHistory, InsertMaintenanceHistory,
  AiModelPerformance, InsertAiModelPerformance, UpdateAiModelPerformance
} from "@shared/schema";
import type { IStorage } from "./storage";

export class DrizzleStorage implements IStorage {
  // Facilities
  async getAllFacilities(): Promise<Facility[]> {
    return await db.select().from(schema.facilities);
  }

  async getFacility(id: number): Promise<Facility | undefined> {
    const results = await db.select().from(schema.facilities).where(eq(schema.facilities.id, id));
    return results[0];
  }

  async createFacility(facility: InsertFacility): Promise<Facility> {
    const results = await db.insert(schema.facilities).values(facility).returning();
    return results[0];
  }

  // Metrics
  async getFacilityMetrics(facilityId: number): Promise<Metric[]> {
    return await db.select().from(schema.metrics)
      .where(eq(schema.metrics.facilityId, facilityId))
      .orderBy(desc(schema.metrics.timestamp));
  }

  async createMetric(metric: InsertMetric): Promise<Metric> {
    const results = await db.insert(schema.metrics).values(metric).returning();
    return results[0];
  }

  // Alerts
  async getAllAlerts(): Promise<Alert[]> {
    return await db.select().from(schema.alerts).orderBy(desc(schema.alerts.createdAt));
  }

  async getFacilityAlerts(facilityId: number): Promise<Alert[]> {
    return await db.select().from(schema.alerts)
      .where(eq(schema.alerts.facilityId, facilityId))
      .orderBy(desc(schema.alerts.createdAt));
  }

  async createAlert(alert: InsertAlert): Promise<Alert> {
    const results = await db.insert(schema.alerts).values(alert).returning();
    return results[0];
  }

  async updateAlert(id: number, updates: Partial<Alert>): Promise<Alert | undefined> {
    const results = await db.update(schema.alerts)
      .set(updates)
      .where(eq(schema.alerts.id, id))
      .returning();
    return results[0];
  }

  // Dashboard Widgets
  async getAllWidgets(): Promise<DashboardWidget[]> {
    return await db.select().from(schema.dashboardWidgets);
  }

  async getWidget(id: number): Promise<DashboardWidget | undefined> {
    const results = await db.select().from(schema.dashboardWidgets).where(eq(schema.dashboardWidgets.id, id));
    return results[0];
  }

  async createWidget(widget: InsertDashboardWidget): Promise<DashboardWidget> {
    const results = await db.insert(schema.dashboardWidgets).values(widget).returning();
    return results[0];
  }

  async updateWidget(id: number, updates: Partial<DashboardWidget>): Promise<DashboardWidget | undefined> {
    const results = await db.update(schema.dashboardWidgets)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.dashboardWidgets.id, id))
      .returning();
    return results[0];
  }

  async updateWidgetPositions(widgets: { id: number; position: number }[]): Promise<void> {
    for (const widget of widgets) {
      await db.update(schema.dashboardWidgets)
        .set({ position: widget.position, updatedAt: new Date() })
        .where(eq(schema.dashboardWidgets.id, widget.id));
    }
  }

  async deleteWidget(id: number): Promise<boolean> {
    const results = await db.delete(schema.dashboardWidgets).where(eq(schema.dashboardWidgets.id, id)).returning();
    return results.length > 0;
  }

  // Admin Configuration
  async getAllAdminConfigs(): Promise<AdminConfig[]> {
    return await db.select().from(schema.adminConfig);
  }

  async getAdminConfigsByType(configType: string): Promise<AdminConfig[]> {
    return await db.select().from(schema.adminConfig).where(eq(schema.adminConfig.configType, configType));
  }

  async createAdminConfig(config: InsertAdminConfig): Promise<AdminConfig> {
    const results = await db.insert(schema.adminConfig).values(config).returning();
    return results[0];
  }

  async updateAdminConfig(id: number, updates: Partial<AdminConfig>): Promise<AdminConfig | undefined> {
    const results = await db.update(schema.adminConfig)
      .set(updates)
      .where(eq(schema.adminConfig.id, id))
      .returning();
    return results[0];
  }

  async deleteAdminConfig(id: number): Promise<boolean> {
    const results = await db.delete(schema.adminConfig).where(eq(schema.adminConfig.id, id)).returning();
    return results.length > 0;
  }

  // Materials Management
  async getAllMaterials(): Promise<Material[]> {
    return await db.select().from(schema.materials);
  }

  async getMaterial(id: number): Promise<Material | undefined> {
    const results = await db.select().from(schema.materials).where(eq(schema.materials.id, id));
    return results[0];
  }

  async createMaterial(material: InsertMaterial): Promise<Material> {
    const results = await db.insert(schema.materials).values(material).returning();
    return results[0];
  }

  async updateMaterial(id: number, updates: UpdateMaterial): Promise<Material | undefined> {
    const results = await db.update(schema.materials)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.materials.id, id))
      .returning();
    return results[0];
  }

  async deleteMaterial(id: number): Promise<boolean> {
    const results = await db.delete(schema.materials).where(eq(schema.materials.id, id)).returning();
    return results.length > 0;
  }

  // Storage Bins Management
  async getAllStorageBins(): Promise<StorageBin[]> {
    return await db.select().from(schema.storageBins);
  }

  async getStorageBin(id: number): Promise<StorageBin | undefined> {
    const results = await db.select().from(schema.storageBins).where(eq(schema.storageBins.id, id));
    return results[0];
  }

  async createStorageBin(bin: InsertStorageBin): Promise<StorageBin> {
    const results = await db.insert(schema.storageBins).values(bin).returning();
    return results[0];
  }

  async updateStorageBin(id: number, updates: UpdateStorageBin): Promise<StorageBin | undefined> {
    const results = await db.update(schema.storageBins)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.storageBins.id, id))
      .returning();
    return results[0];
  }

  async deleteStorageBin(id: number): Promise<boolean> {
    const results = await db.delete(schema.storageBins).where(eq(schema.storageBins.id, id)).returning();
    return results.length > 0;
  }

  // Bin Materials Assignment
  async getAllBinMaterials(): Promise<BinMaterial[]> {
    return await db.select().from(schema.binMaterials);
  }

  async getBinMaterial(id: number): Promise<BinMaterial | undefined> {
    const results = await db.select().from(schema.binMaterials).where(eq(schema.binMaterials.id, id));
    return results[0];
  }

  async createBinMaterial(assignment: InsertBinMaterial): Promise<BinMaterial> {
    const results = await db.insert(schema.binMaterials).values(assignment).returning();
    return results[0];
  }

  async updateBinMaterial(id: number, updates: UpdateBinMaterial): Promise<BinMaterial | undefined> {
    const results = await db.update(schema.binMaterials)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.binMaterials.id, id))
      .returning();
    return results[0];
  }

  async deleteBinMaterial(id: number): Promise<boolean> {
    const results = await db.delete(schema.binMaterials).where(eq(schema.binMaterials.id, id)).returning();
    return results.length > 0;
  }

  // Production Orders Management
  async getAllProductionOrders(): Promise<ProductionOrder[]> {
    return await db.select().from(schema.productionOrders);
  }

  async getProductionOrder(id: number): Promise<ProductionOrder | undefined> {
    const results = await db.select().from(schema.productionOrders).where(eq(schema.productionOrders.id, id));
    return results[0];
  }

  async createProductionOrder(order: InsertProductionOrder): Promise<ProductionOrder> {
    const results = await db.insert(schema.productionOrders).values(order).returning();
    return results[0];
  }

  async updateProductionOrder(id: number, updates: UpdateProductionOrder): Promise<ProductionOrder | undefined> {
    const results = await db.update(schema.productionOrders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.productionOrders.id, id))
      .returning();
    return results[0];
  }

  async deleteProductionOrder(id: number): Promise<boolean> {
    const results = await db.delete(schema.productionOrders).where(eq(schema.productionOrders.id, id)).returning();
    return results.length > 0;
  }

  // RFID Asset Management
  async getAllRfidAssets(): Promise<RfidAsset[]> {
    return await db.select().from(schema.rfidAssets);
  }

  async getRfidAsset(id: number): Promise<RfidAsset | undefined> {
    const results = await db.select().from(schema.rfidAssets).where(eq(schema.rfidAssets.id, id));
    return results[0];
  }

  async getRfidAssetByTag(rfidTag: string): Promise<RfidAsset | undefined> {
    const results = await db.select().from(schema.rfidAssets).where(eq(schema.rfidAssets.rfidTag, rfidTag));
    return results[0];
  }

  async createRfidAsset(asset: InsertRfidAsset): Promise<RfidAsset> {
    const results = await db.insert(schema.rfidAssets).values(asset).returning();
    return results[0];
  }

  async updateRfidAsset(id: number, updates: UpdateRfidAsset): Promise<RfidAsset | undefined> {
    const results = await db.update(schema.rfidAssets)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.rfidAssets.id, id))
      .returning();
    return results[0];
  }

  async deleteRfidAsset(id: number): Promise<boolean> {
    const results = await db.delete(schema.rfidAssets).where(eq(schema.rfidAssets.id, id)).returning();
    return results.length > 0;
  }

  // RFID Location History
  async getAssetLocationHistory(assetId: number): Promise<RfidLocationHistory[]> {
    return await db.select().from(schema.rfidLocationHistory)
      .where(eq(schema.rfidLocationHistory.rfidAssetId, assetId))
      .orderBy(desc(schema.rfidLocationHistory.timestamp));
  }

  async createLocationHistory(history: InsertRfidLocationHistory): Promise<RfidLocationHistory> {
    const results = await db.insert(schema.rfidLocationHistory).values(history).returning();
    return results[0];
  }

  // RFID Readers Management
  async getAllRfidReaders(): Promise<RfidReader[]> {
    return await db.select().from(schema.rfidReaders);
  }

  async getRfidReader(id: number): Promise<RfidReader | undefined> {
    const results = await db.select().from(schema.rfidReaders).where(eq(schema.rfidReaders.id, id));
    return results[0];
  }

  async createRfidReader(reader: InsertRfidReader): Promise<RfidReader> {
    const results = await db.insert(schema.rfidReaders).values(reader).returning();
    return results[0];
  }

  async updateRfidReader(id: number, updates: UpdateRfidReader): Promise<RfidReader | undefined> {
    const results = await db.update(schema.rfidReaders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.rfidReaders.id, id))
      .returning();
    return results[0];
  }

  async deleteRfidReader(id: number): Promise<boolean> {
    const results = await db.delete(schema.rfidReaders).where(eq(schema.rfidReaders.id, id)).returning();
    return results.length > 0;
  }

  // Weighbridge Management
  async getAllWeighbridgeTransactions(): Promise<WeighbridgeTransaction[]> {
    return await db.select().from(schema.weighbridgeTransactions).orderBy(desc(schema.weighbridgeTransactions.createdAt));
  }

  async getWeighbridgeTransaction(id: number): Promise<WeighbridgeTransaction | undefined> {
    const results = await db.select().from(schema.weighbridgeTransactions).where(eq(schema.weighbridgeTransactions.id, id));
    return results[0];
  }

  async getTransactionByTicket(ticketNumber: string): Promise<WeighbridgeTransaction | undefined> {
    const results = await db.select().from(schema.weighbridgeTransactions)
      .where(eq(schema.weighbridgeTransactions.ticketNumber, ticketNumber));
    return results[0];
  }

  async createWeighbridgeTransaction(transaction: InsertWeighbridgeTransaction): Promise<WeighbridgeTransaction> {
    const results = await db.insert(schema.weighbridgeTransactions).values(transaction).returning();
    return results[0];
  }

  async updateWeighbridgeTransaction(id: number, updates: Partial<WeighbridgeTransaction>): Promise<WeighbridgeTransaction | undefined> {
    const results = await db.update(schema.weighbridgeTransactions)
      .set(updates)
      .where(eq(schema.weighbridgeTransactions.id, id))
      .returning();
    return results[0];
  }

  async deleteWeighbridgeTransaction(id: number): Promise<boolean> {
    const results = await db.delete(schema.weighbridgeTransactions).where(eq(schema.weighbridgeTransactions.id, id)).returning();
    return results.length > 0;
  }

  // Weighbridge Queue Management
  async getAllWeighbridgeQueues(): Promise<WeighbridgeQueue[]> {
    return await db.select().from(schema.weighbridgeQueues).orderBy(schema.weighbridgeQueues.queuePosition);
  }

  async getWeighbridgeQueue(id: number): Promise<WeighbridgeQueue | undefined> {
    const results = await db.select().from(schema.weighbridgeQueues).where(eq(schema.weighbridgeQueues.id, id));
    return results[0];
  }

  async createWeighbridgeQueue(queue: InsertWeighbridgeQueue): Promise<WeighbridgeQueue> {
    const results = await db.insert(schema.weighbridgeQueues).values(queue).returning();
    return results[0];
  }

  async updateWeighbridgeQueue(id: number, updates: Partial<WeighbridgeQueue>): Promise<WeighbridgeQueue | undefined> {
    const results = await db.update(schema.weighbridgeQueues)
      .set(updates)
      .where(eq(schema.weighbridgeQueues.id, id))
      .returning();
    return results[0];
  }

  async deleteWeighbridgeQueue(id: number): Promise<boolean> {
    const results = await db.delete(schema.weighbridgeQueues).where(eq(schema.weighbridgeQueues.id, id)).returning();
    return results.length > 0;
  }

  // Weighbridge Scale Management
  async getAllWeighbridgeScales(): Promise<WeighbridgeScale[]> {
    return await db.select().from(schema.weighbridgeScales);
  }

  async getWeighbridgeScale(id: number): Promise<WeighbridgeScale | undefined> {
    const results = await db.select().from(schema.weighbridgeScales).where(eq(schema.weighbridgeScales.id, id));
    return results[0];
  }

  async createWeighbridgeScale(scale: InsertWeighbridgeScale): Promise<WeighbridgeScale> {
    const results = await db.insert(schema.weighbridgeScales).values(scale).returning();
    return results[0];
  }

  async updateWeighbridgeScale(id: number, updates: Partial<WeighbridgeScale>): Promise<WeighbridgeScale | undefined> {
    const results = await db.update(schema.weighbridgeScales)
      .set(updates)
      .where(eq(schema.weighbridgeScales.id, id))
      .returning();
    return results[0];
  }

  async deleteWeighbridgeScale(id: number): Promise<boolean> {
    const results = await db.delete(schema.weighbridgeScales).where(eq(schema.weighbridgeScales.id, id)).returning();
    return results.length > 0;
  }

  // Truck Management
  async getAllTrucks(): Promise<Truck[]> {
    return await db.select().from(schema.trucks);
  }

  async getTruck(id: number): Promise<Truck | undefined> {
    const results = await db.select().from(schema.trucks).where(eq(schema.trucks.id, id));
    return results[0];
  }

  async getTruckByLicense(licensePlate: string): Promise<Truck | undefined> {
    const results = await db.select().from(schema.trucks).where(eq(schema.trucks.licensePlate, licensePlate));
    return results[0];
  }

  async createTruck(truck: InsertTruck): Promise<Truck> {
    const results = await db.insert(schema.trucks).values(truck).returning();
    return results[0];
  }

  async updateTruck(id: number, updates: UpdateTruck): Promise<Truck | undefined> {
    const results = await db.update(schema.trucks)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.trucks.id, id))
      .returning();
    return results[0];
  }

  async deleteTruck(id: number): Promise<boolean> {
    const results = await db.delete(schema.trucks).where(eq(schema.trucks.id, id)).returning();
    return results.length > 0;
  }

  // Driver Management
  async getAllDrivers(): Promise<Driver[]> {
    return await db.select().from(schema.drivers);
  }

  async getDriver(id: number): Promise<Driver | undefined> {
    const results = await db.select().from(schema.drivers).where(eq(schema.drivers.id, id));
    return results[0];
  }

  async getDriverByLicense(licenseNumber: string): Promise<Driver | undefined> {
    const results = await db.select().from(schema.drivers).where(eq(schema.drivers.licenseNumber, licenseNumber));
    return results[0];
  }

  async createDriver(driver: InsertDriver): Promise<Driver> {
    const results = await db.insert(schema.drivers).values(driver).returning();
    return results[0];
  }

  async updateDriver(id: number, updates: UpdateDriver): Promise<Driver | undefined> {
    const results = await db.update(schema.drivers)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.drivers.id, id))
      .returning();
    return results[0];
  }

  async deleteDriver(id: number): Promise<boolean> {
    const results = await db.delete(schema.drivers).where(eq(schema.drivers.id, id)).returning();
    return results.length > 0;
  }

  // Truck Assignment Management
  async getAllTruckAssignments(): Promise<TruckAssignment[]> {
    return await db.select().from(schema.truckAssignments);
  }

  async getActiveTruckAssignments(): Promise<TruckAssignment[]> {
    return await db.select().from(schema.truckAssignments).where(eq(schema.truckAssignments.isActive, true));
  }

  async getTruckAssignment(id: number): Promise<TruckAssignment | undefined> {
    const results = await db.select().from(schema.truckAssignments).where(eq(schema.truckAssignments.id, id));
    return results[0];
  }

  async createTruckAssignment(assignment: InsertTruckAssignment): Promise<TruckAssignment> {
    const results = await db.insert(schema.truckAssignments).values(assignment).returning();
    return results[0];
  }

  async updateTruckAssignment(id: number, updates: Partial<TruckAssignment>): Promise<TruckAssignment | undefined> {
    const results = await db.update(schema.truckAssignments)
      .set(updates)
      .where(eq(schema.truckAssignments.id, id))
      .returning();
    return results[0];
  }

  async deleteTruckAssignment(id: number): Promise<boolean> {
    const results = await db.delete(schema.truckAssignments).where(eq(schema.truckAssignments.id, id)).returning();
    return results.length > 0;
  }

  // Truck Maintenance Management
  async getAllTruckMaintenance(): Promise<TruckMaintenance[]> {
    return await db.select().from(schema.truckMaintenance);
  }

  async getTruckMaintenance(id: number): Promise<TruckMaintenance | undefined> {
    const results = await db.select().from(schema.truckMaintenance).where(eq(schema.truckMaintenance.id, id));
    return results[0];
  }

  async getTruckMaintenanceByTruck(truckId: number): Promise<TruckMaintenance[]> {
    return await db.select().from(schema.truckMaintenance).where(eq(schema.truckMaintenance.truckId, truckId));
  }

  async createTruckMaintenance(maintenance: InsertTruckMaintenance): Promise<TruckMaintenance> {
    const results = await db.insert(schema.truckMaintenance).values(maintenance).returning();
    return results[0];
  }

  async updateTruckMaintenance(id: number, updates: UpdateTruckMaintenance): Promise<TruckMaintenance | undefined> {
    const results = await db.update(schema.truckMaintenance)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.truckMaintenance.id, id))
      .returning();
    return results[0];
  }

  async deleteTruckMaintenance(id: number): Promise<boolean> {
    const results = await db.delete(schema.truckMaintenance).where(eq(schema.truckMaintenance.id, id)).returning();
    return results.length > 0;
  }

  // ==================== PREDICTIVE MAINTENANCE AI METHODS ====================

  // Equipment Management
  async getAllEquipment(): Promise<Equipment[]> {
    return await db.select().from(schema.equipment);
  }

  async getEquipment(id: number): Promise<Equipment | undefined> {
    const results = await db.select().from(schema.equipment).where(eq(schema.equipment.id, id));
    return results[0];
  }

  async getEquipmentByEquipmentId(equipmentId: string): Promise<Equipment | undefined> {
    const results = await db.select().from(schema.equipment).where(eq(schema.equipment.equipmentId, equipmentId));
    return results[0];
  }

  async createEquipment(equipment: InsertEquipment): Promise<Equipment> {
    const results = await db.insert(schema.equipment).values(equipment).returning();
    return results[0];
  }

  async updateEquipment(id: number, updates: UpdateEquipment): Promise<Equipment | undefined> {
    const results = await db.update(schema.equipment)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.equipment.id, id))
      .returning();
    return results[0];
  }

  async deleteEquipment(id: number): Promise<boolean> {
    const results = await db.delete(schema.equipment).where(eq(schema.equipment.id, id)).returning();
    return results.length > 0;
  }

  // Sensor Data Management
  async getSensorData(equipmentId: number, limit: number = 100): Promise<SensorData[]> {
    return await db.select().from(schema.sensorData)
      .where(eq(schema.sensorData.equipmentId, equipmentId))
      .orderBy(desc(schema.sensorData.timestamp))
      .limit(limit);
  }

  async getLatestSensorData(equipmentId: number): Promise<SensorData[]> {
    return await db.select().from(schema.sensorData)
      .where(eq(schema.sensorData.equipmentId, equipmentId))
      .orderBy(desc(schema.sensorData.timestamp))
      .limit(20);
  }

  async createSensorData(sensorData: InsertSensorData): Promise<SensorData> {
    const results = await db.insert(schema.sensorData).values(sensorData).returning();
    return results[0];
  }

  async createBatchSensorData(sensorDataBatch: InsertSensorData[]): Promise<SensorData[]> {
    const results = await db.insert(schema.sensorData).values(sensorDataBatch).returning();
    return results;
  }

  // Failure Predictions Management
  async getAllFailurePredictions(): Promise<FailurePrediction[]> {
    return await db.select().from(schema.failurePredictions)
      .orderBy(desc(schema.failurePredictions.createdAt));
  }

  async getActiveFailurePredictions(): Promise<FailurePrediction[]> {
    return await db.select().from(schema.failurePredictions)
      .where(eq(schema.failurePredictions.isActive, true))
      .orderBy(desc(schema.failurePredictions.failureProbability));
  }

  async getEquipmentFailurePredictions(equipmentId: number): Promise<FailurePrediction[]> {
    return await db.select().from(schema.failurePredictions)
      .where(eq(schema.failurePredictions.equipmentId, equipmentId))
      .orderBy(desc(schema.failurePredictions.createdAt));
  }

  async createFailurePrediction(prediction: InsertFailurePrediction): Promise<FailurePrediction> {
    const results = await db.insert(schema.failurePredictions).values(prediction).returning();
    return results[0];
  }

  async updateFailurePrediction(id: number, updates: UpdateFailurePrediction): Promise<FailurePrediction | undefined> {
    const results = await db.update(schema.failurePredictions)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.failurePredictions.id, id))
      .returning();
    return results[0];
  }

  async deleteFailurePrediction(id: number): Promise<boolean> {
    const results = await db.delete(schema.failurePredictions).where(eq(schema.failurePredictions.id, id)).returning();
    return results.length > 0;
  }

  // Maintenance Work Orders Management
  async getAllMaintenanceWorkOrders(): Promise<MaintenanceWorkOrder[]> {
    return await db.select().from(schema.maintenanceWorkOrders)
      .orderBy(desc(schema.maintenanceWorkOrders.createdAt));
  }

  async getMaintenanceWorkOrder(id: number): Promise<MaintenanceWorkOrder | undefined> {
    const results = await db.select().from(schema.maintenanceWorkOrders)
      .where(eq(schema.maintenanceWorkOrders.id, id));
    return results[0];
  }

  async getEquipmentWorkOrders(equipmentId: number): Promise<MaintenanceWorkOrder[]> {
    return await db.select().from(schema.maintenanceWorkOrders)
      .where(eq(schema.maintenanceWorkOrders.equipmentId, equipmentId))
      .orderBy(desc(schema.maintenanceWorkOrders.createdAt));
  }

  async createMaintenanceWorkOrder(workOrder: InsertMaintenanceWorkOrder): Promise<MaintenanceWorkOrder> {
    const results = await db.insert(schema.maintenanceWorkOrders).values(workOrder).returning();
    return results[0];
  }

  async updateMaintenanceWorkOrder(id: number, updates: UpdateMaintenanceWorkOrder): Promise<MaintenanceWorkOrder | undefined> {
    const results = await db.update(schema.maintenanceWorkOrders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.maintenanceWorkOrders.id, id))
      .returning();
    return results[0];
  }

  async deleteMaintenanceWorkOrder(id: number): Promise<boolean> {
    const results = await db.delete(schema.maintenanceWorkOrders).where(eq(schema.maintenanceWorkOrders.id, id)).returning();
    return results.length > 0;
  }

  // Maintenance History Management
  async getAllMaintenanceHistory(): Promise<MaintenanceHistory[]> {
    return await db.select().from(schema.maintenanceHistory)
      .orderBy(desc(schema.maintenanceHistory.completedAt));
  }

  async getEquipmentMaintenanceHistory(equipmentId: number): Promise<MaintenanceHistory[]> {
    return await db.select().from(schema.maintenanceHistory)
      .where(eq(schema.maintenanceHistory.equipmentId, equipmentId))
      .orderBy(desc(schema.maintenanceHistory.completedAt));
  }

  async createMaintenanceHistory(history: InsertMaintenanceHistory): Promise<MaintenanceHistory> {
    const results = await db.insert(schema.maintenanceHistory).values(history).returning();
    return results[0];
  }

  // AI Model Performance Management
  async getAllAiModelPerformance(): Promise<AiModelPerformance[]> {
    return await db.select().from(schema.aiModelPerformance)
      .orderBy(desc(schema.aiModelPerformance.updatedAt));
  }

  async getActiveAiModels(): Promise<AiModelPerformance[]> {
    return await db.select().from(schema.aiModelPerformance)
      .where(eq(schema.aiModelPerformance.isActive, true))
      .orderBy(desc(schema.aiModelPerformance.accuracy));
  }

  async createAiModelPerformance(model: InsertAiModelPerformance): Promise<AiModelPerformance> {
    const results = await db.insert(schema.aiModelPerformance).values(model).returning();
    return results[0];
  }

  async updateAiModelPerformance(id: number, updates: UpdateAiModelPerformance): Promise<AiModelPerformance | undefined> {
    const results = await db.update(schema.aiModelPerformance)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.aiModelPerformance.id, id))
      .returning();
    return results[0];
  }
}