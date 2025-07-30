import { pgTable, text, serial, integer, boolean, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const facilities = pgTable("facilities", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  location: text("location").notNull(),
  status: text("status").notNull(), // 'operational', 'warning', 'offline'
  dailyProduction: real("daily_production").notNull(),
  efficiency: real("efficiency").notNull(),
  latitude: real("latitude").notNull(),
  longitude: real("longitude").notNull(),
  lastUpdated: timestamp("last_updated").defaultNow(),
});

export const metrics = pgTable("metrics", {
  id: serial("id").primaryKey(),
  facilityId: integer("facility_id").references(() => facilities.id),
  metricType: text("metric_type").notNull(),
  value: real("value").notNull(),
  unit: text("unit").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const alerts = pgTable("alerts", {
  id: serial("id").primaryKey(),
  facilityId: integer("facility_id").references(() => facilities.id),
  severity: text("severity").notNull(), // 'low', 'medium', 'high', 'critical'
  message: text("message").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertFacilitySchema = createInsertSchema(facilities).omit({
  id: true,
  lastUpdated: true,
});

export const insertMetricSchema = createInsertSchema(metrics).omit({
  id: true,
  timestamp: true,
});

export const insertAlertSchema = createInsertSchema(alerts).omit({
  id: true,
  createdAt: true,
});

export type Facility = typeof facilities.$inferSelect;
export type InsertFacility = z.infer<typeof insertFacilitySchema>;
export type Metric = typeof metrics.$inferSelect;
export type InsertMetric = z.infer<typeof insertMetricSchema>;
export type Alert = typeof alerts.$inferSelect;
export type InsertAlert = z.infer<typeof insertAlertSchema>;

// Weighbridge Management Schema
export const weighbridgeTransactions = pgTable("weighbridge_transactions", {
  id: serial("id").primaryKey(),
  ticketNumber: text("ticket_number").notNull().unique(),
  truckLicensePlate: text("truck_license_plate").notNull(),
  driverName: text("driver_name").notNull(),
  driverLicense: text("driver_license"),
  materialType: text("material_type").notNull(),
  supplier: text("supplier"),
  customer: text("customer"),
  grossWeight: real("gross_weight"),
  tareWeight: real("tare_weight"),
  netWeight: real("net_weight"),
  firstWeighTime: timestamp("first_weigh_time"),
  secondWeighTime: timestamp("second_weigh_time"),
  status: text("status").notNull().default('in_progress'), // 'in_progress', 'completed', 'cancelled'
  transactionType: text("transaction_type").notNull(), // 'inbound', 'outbound'
  weighbridgeOperator: text("weighbridge_operator").notNull(),
  remarks: text("remarks"),
  createdAt: timestamp("created_at").defaultNow(),
  completedAt: timestamp("completed_at"),
});

export const weighbridgeQueues = pgTable("weighbridge_queues", {
  id: serial("id").primaryKey(),
  truckLicensePlate: text("truck_license_plate").notNull(),
  driverName: text("driver_name").notNull(),
  materialType: text("material_type").notNull(),
  transactionType: text("transaction_type").notNull(), // 'inbound', 'outbound'
  priority: text("priority").notNull().default('normal'), // 'urgent', 'high', 'normal', 'low'
  estimatedWeight: real("estimated_weight"),
  queuePosition: integer("queue_position").notNull(),
  waitStartTime: timestamp("wait_start_time").defaultNow(),
  status: text("status").notNull().default('waiting'), // 'waiting', 'called', 'weighing', 'completed'
});

export const weighbridgeScales = pgTable("weighbridge_scales", {
  id: serial("id").primaryKey(),
  scaleName: text("scale_name").notNull(),
  scaleId: text("scale_id").notNull().unique(),
  location: text("location").notNull(),
  capacity: real("capacity").notNull(), // in tons
  accuracy: real("accuracy").notNull(), // in kg
  status: text("status").notNull().default('operational'), // 'operational', 'maintenance', 'offline'
  currentWeight: real("current_weight").default(0),
  isOccupied: boolean("is_occupied").default(false),
  lastCalibration: timestamp("last_calibration"),
  nextCalibration: timestamp("next_calibration"),
  operatorId: text("operator_id"),
});

export const insertWeighbridgeTransactionSchema = createInsertSchema(weighbridgeTransactions).omit({
  id: true,
  createdAt: true,
});

export const insertWeighbridgeQueueSchema = createInsertSchema(weighbridgeQueues).omit({
  id: true,
  waitStartTime: true,
});

export const insertWeighbridgeScaleSchema = createInsertSchema(weighbridgeScales).omit({
  id: true,
});

export type WeighbridgeTransaction = typeof weighbridgeTransactions.$inferSelect;
export type InsertWeighbridgeTransaction = z.infer<typeof insertWeighbridgeTransactionSchema>;
export type WeighbridgeQueue = typeof weighbridgeQueues.$inferSelect;
export type InsertWeighbridgeQueue = z.infer<typeof insertWeighbridgeQueueSchema>;
export type WeighbridgeScale = typeof weighbridgeScales.$inferSelect;
export type InsertWeighbridgeScale = z.infer<typeof insertWeighbridgeScaleSchema>;

// Truck Management Schema
export const trucks = pgTable("trucks", {
  id: serial("id").primaryKey(),
  licensePlate: text("license_plate").notNull().unique(),
  make: text("make").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  tareWeight: real("tare_weight").notNull(), // Empty weight in tons
  maxCapacity: real("max_capacity").notNull(), // Maximum load capacity in tons
  ownerCompany: text("owner_company").notNull(),
  contactNumber: text("contact_number"),
  status: text("status").notNull().default('active'), // 'active', 'inactive', 'maintenance', 'suspended'
  registrationDate: timestamp("registration_date").notNull().defaultNow(),
  lastInspection: timestamp("last_inspection"),
  nextInspection: timestamp("next_inspection"),
  insuranceExpiry: timestamp("insurance_expiry"),
  remarks: text("remarks"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const drivers = pgTable("drivers", {
  id: serial("id").primaryKey(),
  driverName: text("driver_name").notNull(),
  licenseNumber: text("license_number").notNull().unique(),
  nationalId: text("national_id").notNull().unique(),
  phoneNumber: text("phone_number").notNull(),
  email: text("email"),
  company: text("company").notNull(),
  licenseType: text("license_type").notNull(), // e.g., "Heavy Vehicle", "Light Vehicle"
  licenseExpiry: timestamp("license_expiry").notNull(),
  status: text("status").notNull().default('active'), // 'active', 'inactive', 'suspended', 'pending_approval'
  emergencyContact: text("emergency_contact"),
  emergencyContactName: text("emergency_contact_name"),
  address: text("address"),
  dateOfBirth: timestamp("date_of_birth"),
  registrationDate: timestamp("registration_date").notNull().defaultNow(),
  lastMedicalCheckup: timestamp("last_medical_checkup"),
  nextMedicalCheckup: timestamp("next_medical_checkup"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const truckAssignments = pgTable("truck_assignments", {
  id: serial("id").primaryKey(),
  truckId: integer("truck_id").notNull().references(() => trucks.id),
  driverId: integer("driver_id").notNull().references(() => drivers.id),
  assignedDate: timestamp("assigned_date").notNull().defaultNow(),
  unassignedDate: timestamp("unassigned_date"),
  isActive: boolean("is_active").notNull().default(true),
  remarks: text("remarks"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const truckMaintenance = pgTable("truck_maintenance", {
  id: serial("id").primaryKey(),
  truckId: integer("truck_id").notNull().references(() => trucks.id),
  maintenanceType: text("maintenance_type").notNull(), // 'scheduled', 'unscheduled', 'inspection', 'repair', 'service'
  description: text("description").notNull(),
  scheduledDate: timestamp("scheduled_date").notNull(),
  completedDate: timestamp("completed_date"),
  status: text("status").notNull().default('scheduled'), // 'scheduled', 'in_progress', 'completed', 'cancelled'
  cost: real("cost"),
  serviceProvider: text("service_provider"),
  mechanicName: text("mechanic_name"),
  partsReplaced: text("parts_replaced"),
  nextServiceDue: timestamp("next_service_due"),
  mileage: integer("mileage"),
  remarks: text("remarks"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Truck Management Schemas and Types
export const insertTruckSchema = createInsertSchema(trucks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateTruckSchema = insertTruckSchema.partial();

export const insertDriverSchema = createInsertSchema(drivers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateDriverSchema = insertDriverSchema.partial();

export const insertTruckAssignmentSchema = createInsertSchema(truckAssignments).omit({
  id: true,
  createdAt: true,
});

export const insertTruckMaintenanceSchema = createInsertSchema(truckMaintenance).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateTruckMaintenanceSchema = insertTruckMaintenanceSchema.partial();

export type Truck = typeof trucks.$inferSelect;
export type InsertTruck = z.infer<typeof insertTruckSchema>;
export type UpdateTruck = z.infer<typeof updateTruckSchema>;
export type Driver = typeof drivers.$inferSelect;
export type InsertDriver = z.infer<typeof insertDriverSchema>;
export type UpdateDriver = z.infer<typeof updateDriverSchema>;
export type TruckAssignment = typeof truckAssignments.$inferSelect;
export type InsertTruckAssignment = z.infer<typeof insertTruckAssignmentSchema>;
export type TruckMaintenance = typeof truckMaintenance.$inferSelect;
export type InsertTruckMaintenance = z.infer<typeof insertTruckMaintenanceSchema>;

// PLC Configuration Tables
export const plcDataBlocks = pgTable("plc_data_blocks", {
  id: serial("id").primaryKey(),
  dbNumber: integer("db_number").notNull().unique(),
  description: text("description"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const plcAddresses = pgTable("plc_addresses", {
  id: serial("id").primaryKey(),
  dbId: integer("db_id").references(() => plcDataBlocks.id),
  offset: integer("offset").notNull(),
  dataType: text("data_type").notNull(), // 'int', 'float', 'string', 'bool'
  length: integer("length").default(1), // for strings and arrays
  tagName: text("tag_name").notNull(),
  description: text("description"),
  unit: text("unit"),
  orderId: text("order_id"),
  batchId: text("batch_id"),
  materialCode: text("material_code"),
  readInterval: integer("read_interval").default(5000), // milliseconds
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const plcReadings = pgTable("plc_readings", {
  id: serial("id").primaryKey(),
  addressId: integer("address_id").references(() => plcAddresses.id),
  value: text("value").notNull(), // stored as text to handle all data types
  timestamp: timestamp("timestamp").defaultNow(),
  orderId: text("order_id"),
  batchId: text("batch_id"),
});

// PLC Configuration Schemas
export const insertPlcDataBlockSchema = createInsertSchema(plcDataBlocks).omit({
  id: true,
  createdAt: true,
});

export const insertPlcAddressSchema = createInsertSchema(plcAddresses).omit({
  id: true,
  createdAt: true,
});

export const insertPlcReadingSchema = createInsertSchema(plcReadings).omit({
  id: true,
  timestamp: true,
});

// PLC Configuration Types
export type PlcDataBlock = typeof plcDataBlocks.$inferSelect;
export type InsertPlcDataBlock = z.infer<typeof insertPlcDataBlockSchema>;
export type PlcAddress = typeof plcAddresses.$inferSelect;
export type InsertPlcAddress = z.infer<typeof insertPlcAddressSchema>;
export type PlcReading = typeof plcReadings.$inferSelect;
export type InsertPlcReading = z.infer<typeof insertPlcReadingSchema>;
export type UpdateTruckMaintenance = z.infer<typeof updateTruckMaintenanceSchema>;

// PLC Connection Settings
export const plcConnectionSettings = pgTable("plc_connection_settings", {
  id: serial("id").primaryKey(),
  ipAddress: text("ip_address").notNull(),
  port: integer("port").notNull().default(102),
  rackNumber: integer("rack_number").notNull().default(0),
  slotNumber: integer("slot_number").notNull().default(2),
  connectionType: text("connection_type").notNull().default('S7-1500'), // 'S7-300', 'S7-400', 'S7-1200', 'S7-1500'
  timeout: integer("timeout").notNull().default(5000), // milliseconds
  retryAttempts: integer("retry_attempts").notNull().default(3),
  isConnected: boolean("is_connected").notNull().default(false),
  lastConnectionTest: timestamp("last_connection_test"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// PLC Connection Settings Schema
export const insertPlcConnectionSettingsSchema = createInsertSchema(plcConnectionSettings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  isConnected: true,
  lastConnectionTest: true,
});

export const updatePlcConnectionSettingsSchema = insertPlcConnectionSettingsSchema.partial();

// PLC Connection Settings Types
export type PlcConnectionSettings = typeof plcConnectionSettings.$inferSelect;
export type InsertPlcConnectionSettings = z.infer<typeof insertPlcConnectionSettingsSchema>;
export type UpdatePlcConnectionSettings = z.infer<typeof updatePlcConnectionSettingsSchema>;

// Chart data types
export type ChartDataPoint = {
  timestamp: string;
  value: number;
  label?: string;
};

export type FacilityMetrics = {
  flowRate: ChartDataPoint[];
  pressure: ChartDataPoint[];
  energyConsumption: ChartDataPoint[];
  qualityScore: ChartDataPoint[];
};

// Dashboard Widget Configuration
export const dashboardWidgets = pgTable("dashboard_widgets", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  chartType: text("chart_type").notNull(), // 'line', 'bar', 'pie', 'donut', 'gauge'
  metricType: text("metric_type").notNull(), // 'pressure', 'flow', 'quality', 'energy'
  facilityId: integer("facility_id").references(() => facilities.id),
  position: integer("position").notNull().default(0),
  width: integer("width").notNull().default(1), // Grid width (1-4)
  height: integer("height").notNull().default(1), // Grid height (1-3)
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Admin Configuration for Chart Types and Values
export const adminConfig = pgTable("admin_config", {
  id: serial("id").primaryKey(),
  configType: text("config_type").notNull(), // 'chart_types', 'metric_types'
  configValue: text("config_value").notNull(),
  displayName: text("display_name").notNull(),
  isEnabled: boolean("is_enabled").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDashboardWidgetSchema = createInsertSchema(dashboardWidgets).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAdminConfigSchema = createInsertSchema(adminConfig).omit({
  id: true,
  createdAt: true,
});

export type DashboardWidget = typeof dashboardWidgets.$inferSelect;
export type InsertDashboardWidget = z.infer<typeof insertDashboardWidgetSchema>;
export type AdminConfig = typeof adminConfig.$inferSelect;
export type InsertAdminConfig = z.infer<typeof insertAdminConfigSchema>;

// Materials Management
export const materials = pgTable("materials", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  code: text("code").notNull().unique(),
  type: text("type").notNull(), // 'Raw Material', 'Treated Material', 'Finished Product'
  stock: real("stock").notNull().default(0),
  unit: text("unit").notNull(), // 'KG', 'L', 'Units', etc.
  cost: real("cost").notNull().default(0),
  reorderLevel: real("reorder_level").notNull().default(0),
  status: text("status").notNull().default('In Stock'), // 'In Stock', 'Low Stock', 'Critical', 'Out of Stock'
  supplier: text("supplier"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Storage Bins Configuration
export const storageBins = pgTable("storage_bins", {
  id: serial("id").primaryKey(),
  binCode: text("bin_code").notNull().unique(),
  binType: text("bin_type").notNull(), // 'standard', 'hazmat', 'refrigerated', 'bulk'
  capacity: real("capacity").notNull(),
  currentOccupancy: real("current_occupancy").default(0),
  warehouseZone: text("warehouse_zone").notNull(),
  aisle: text("aisle"),
  row: text("row"),
  shelf: text("shelf"),
  isActive: boolean("is_active").default(true),
  temperatureControlled: boolean("temperature_controlled").default(false),
  hazmatCertified: boolean("hazmat_certified").default(false),
  maxWeight: real("max_weight"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Bin Material Assignments
export const binMaterials = pgTable("bin_materials", {
  id: serial("id").primaryKey(),
  binName: text("bin_name").notNull(),
  materialName: text("material_name").notNull(),
  materialCode: text("material_code").notNull(),
  hlActive: boolean("hl_active").default(true),
  lockActive: boolean("lock_active").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertMaterialSchema = createInsertSchema(materials).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertStorageBinSchema = createInsertSchema(storageBins).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertBinMaterialSchema = createInsertSchema(binMaterials).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateMaterialSchema = insertMaterialSchema.partial();
export const updateStorageBinSchema = insertStorageBinSchema.partial();
export const updateBinMaterialSchema = insertBinMaterialSchema.partial();

export type Material = typeof materials.$inferSelect;
export type InsertMaterial = z.infer<typeof insertMaterialSchema>;
export type UpdateMaterial = z.infer<typeof updateMaterialSchema>;
export type StorageBin = typeof storageBins.$inferSelect;
export type InsertStorageBin = z.infer<typeof insertStorageBinSchema>;
export type UpdateStorageBin = z.infer<typeof updateStorageBinSchema>;
export type BinMaterial = typeof binMaterials.$inferSelect;
export type InsertBinMaterial = z.infer<typeof insertBinMaterialSchema>;
export type UpdateBinMaterial = z.infer<typeof updateBinMaterialSchema>;

// Production Orders Management
export const productionOrders = pgTable("production_orders", {
  id: serial("id").primaryKey(),
  orderNumber: text("order_number").notNull().unique(),
  productionLine: text("production_line").notNull(), // 'Production Line 1', 'Production Line 2', etc.
  productName: text("product_name").notNull(),
  targetQuantity: real("target_quantity").notNull(),
  currentQuantity: real("current_quantity").notNull().default(0),
  progress: real("progress").notNull().default(0), // Percentage 0-100
  status: text("status").notNull().default('pending'), // 'pending', 'in_progress', 'completed', 'stopped'
  unit: text("unit").notNull().default('KG'),
  recipeId: integer("recipe_id"), // Reference to recipe if using recipes
  priority: text("priority"),
  startTime: timestamp("start_time"),
  endTime: timestamp("end_time"),
  estimatedCompletion: timestamp("estimated_completion"),
  actualCompletion: timestamp("actual_completion"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertProductionOrderSchema = createInsertSchema(productionOrders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateProductionOrderSchema = createInsertSchema(productionOrders).omit({
  id: true,
  orderNumber: true,
  createdAt: true,
}).partial();

export type ProductionOrder = typeof productionOrders.$inferSelect;
export type InsertProductionOrder = z.infer<typeof insertProductionOrderSchema>;
export type UpdateProductionOrder = z.infer<typeof updateProductionOrderSchema>;

// RFID Asset Tracking System
export const rfidAssets = pgTable("rfid_assets", {
  id: serial("id").primaryKey(),
  rfidTag: text("rfid_tag").notNull().unique(),
  assetType: text("asset_type").notNull(), // 'Material Batch', 'Container', 'Equipment', 'Pallet'
  assetName: text("asset_name").notNull(),
  assetCode: text("asset_code").notNull(),
  currentLocation: text("current_location").notNull(),
  zone: text("zone").notNull(), // 'production', 'storage', 'shipping', 'receiving', 'maintenance'
  status: text("status").notNull().default('active'), // 'active', 'inactive', 'maintenance', 'lost'
  batteryLevel: real("battery_level"),
  signalStrength: real("signal_strength"),
  temperature: real("temperature"),
  humidity: real("humidity"),
  unit: text("unit"),
  weight: real("weight"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  lastSeen: timestamp("last_seen"),
});

// RFID Location History
export const rfidLocationHistory = pgTable("rfid_location_history", {
  id: serial("id").primaryKey(),
  rfidAssetId: integer("rfid_asset_id").references(() => rfidAssets.id),
  location: text("location").notNull(),
  zone: text("zone").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
  readerId: text("reader_id"), // RFID reader that detected the tag
  signalStrength: real("signal_strength"),
  movementType: text("movement_type"), // 'entry', 'exit', 'transit'
});

// RFID Readers/Scanners
export const rfidReaders = pgTable("rfid_readers", {
  id: serial("id").primaryKey(),
  readerId: text("reader_id").notNull().unique(),
  readerName: text("reader_name").notNull(),
  readerType: text("reader_type").notNull(), // 'fixed', 'handheld', 'portal'
  location: text("location").notNull(),
  zone: text("zone").notNull(),
  status: text("status").notNull().default('online'), // 'online', 'offline', 'maintenance'
  isActive: boolean("is_active").default(true),
  lastPing: timestamp("last_ping").defaultNow(),
  batteryLevel: real("battery_level"),
  signalRange: real("signal_range"),
  firmware: text("firmware"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertRfidAssetSchema = createInsertSchema(rfidAssets).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertRfidLocationHistorySchema = createInsertSchema(rfidLocationHistory).omit({
  id: true,
  timestamp: true,
});

export const insertRfidReaderSchema = createInsertSchema(rfidReaders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateRfidAssetSchema = insertRfidAssetSchema.partial();
export const updateRfidReaderSchema = insertRfidReaderSchema.partial();

export type RfidAsset = typeof rfidAssets.$inferSelect;
export type InsertRfidAsset = z.infer<typeof insertRfidAssetSchema>;
export type UpdateRfidAsset = z.infer<typeof updateRfidAssetSchema>;
export type RfidLocationHistory = typeof rfidLocationHistory.$inferSelect;
export type InsertRfidLocationHistory = z.infer<typeof insertRfidLocationHistorySchema>;
export type RfidReader = typeof rfidReaders.$inferSelect;
export type InsertRfidReader = z.infer<typeof insertRfidReaderSchema>;
export type UpdateRfidReader = z.infer<typeof updateRfidReaderSchema>;

// ==================== PREDICTIVE MAINTENANCE AI SYSTEM ====================

// Equipment Registry for Predictive Maintenance
export const equipment = pgTable("equipment", {
  id: serial("id").primaryKey(),
  equipmentId: text("equipment_id").notNull().unique(),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'pump', 'motor', 'valve', 'sensor', 'compressor', 'heat_exchanger'
  manufacturer: text("manufacturer").notNull(),
  model: text("model").notNull(),
  serialNumber: text("serial_number").notNull(),
  installationDate: timestamp("installation_date").notNull(),
  location: text("location").notNull(),
  zone: text("zone").notNull(),
  criticality: text("criticality").notNull().default('medium'), // 'critical', 'high', 'medium', 'low'
  operatingHours: real("operating_hours").default(0),
  mtbf: real("mtbf"), // Mean Time Between Failures (hours)
  mttr: real("mttr"), // Mean Time To Repair (hours)
  lastMaintenanceDate: timestamp("last_maintenance_date"),
  nextScheduledMaintenance: timestamp("next_scheduled_maintenance"),
  status: text("status").notNull().default('operational'), // 'operational', 'warning', 'critical', 'maintenance', 'offline'
  healthScore: real("health_score").default(100), // AI-calculated health score (0-100)
  specifications: text("specifications"), // JSON string of technical specs
  maintenanceNotes: text("maintenance_notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Real-time Sensor Data for Equipment Monitoring
export const sensorData = pgTable("sensor_data", {
  id: serial("id").primaryKey(),
  equipmentId: integer("equipment_id").references(() => equipment.id),
  sensorType: text("sensor_type").notNull(), // 'temperature', 'vibration', 'pressure', 'flow', 'current', 'voltage'
  value: real("value").notNull(),
  unit: text("unit").notNull(), // 'C', 'Hz', 'bar', 'm3/h', 'A', 'V'
  normalMin: real("normal_min").notNull(),
  normalMax: real("normal_max").notNull(),
  warningMin: real("warning_min").notNull(),
  warningMax: real("warning_max").notNull(),
  criticalMin: real("critical_min").notNull(),
  criticalMax: real("critical_max").notNull(),
  status: text("status").notNull().default('normal'), // 'normal', 'warning', 'critical'
  timestamp: timestamp("timestamp").defaultNow(),
  qualityFlag: boolean("quality_flag").default(true), // Data quality indicator
});

// AI Failure Predictions
export const failurePredictions = pgTable("failure_predictions", {
  id: serial("id").primaryKey(),
  equipmentId: integer("equipment_id").references(() => equipment.id),
  predictionType: text("prediction_type").notNull(), // 'bearing_failure', 'overheating', 'cavitation', 'electrical_fault'
  failureProbability: real("failure_probability").notNull(), // 0-1 probability
  confidenceLevel: real("confidence_level").notNull(), // 0-1 confidence
  timeToFailure: integer("time_to_failure"), // Hours until predicted failure
  riskLevel: text("risk_level").notNull(), // 'low', 'medium', 'high', 'critical'
  rootCause: text("root_cause").notNull(),
  recommendations: text("recommendations").notNull(), // AI-generated maintenance recommendations
  contributingFactors: text("contributing_factors"), // JSON array of factors
  sensorAnalysis: text("sensor_analysis"), // AI analysis of sensor patterns
  predictionModel: text("prediction_model").notNull(), // 'lstm', 'random_forest', 'svm', 'neural_network'
  modelAccuracy: real("model_accuracy"), // Historical accuracy of this model
  isActive: boolean("is_active").default(true),
  reviewedBy: text("reviewed_by"), // Maintenance engineer who reviewed
  reviewedAt: timestamp("reviewed_at"),
  resolvedAt: timestamp("resolved_at"),
  actualOutcome: text("actual_outcome"), // 'failure_occurred', 'maintenance_prevented', 'false_positive'
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Maintenance Work Orders
export const maintenanceWorkOrders = pgTable("maintenance_work_orders", {
  id: serial("id").primaryKey(),
  workOrderNumber: text("work_order_number").notNull().unique(),
  equipmentId: integer("equipment_id").references(() => equipment.id),
  failurePredictionId: integer("failure_prediction_id").references(() => failurePredictions.id),
  priority: text("priority").notNull(), // 'urgent', 'high', 'medium', 'low'
  type: text("type").notNull(), // 'predictive', 'preventive', 'corrective', 'emergency'
  title: text("title").notNull(),
  description: text("description").notNull(),
  estimatedDuration: integer("estimated_duration"), // hours
  estimatedCost: real("estimated_cost"),
  requiredParts: text("required_parts"), // JSON array of parts
  requiredSkills: text("required_skills"), // JSON array of skills
  assignedTo: text("assigned_to"),
  scheduledStart: timestamp("scheduled_start"),
  scheduledEnd: timestamp("scheduled_end"),
  actualStart: timestamp("actual_start"),
  actualEnd: timestamp("actual_end"),
  status: text("status").notNull().default('pending'), // 'pending', 'scheduled', 'in_progress', 'completed', 'cancelled'
  completionNotes: text("completion_notes"),
  actualCost: real("actual_cost"),
  partsUsed: text("parts_used"), // JSON array of actual parts used
  downtime: integer("downtime"), // Minutes of equipment downtime
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Maintenance History
export const maintenanceHistory = pgTable("maintenance_history", {
  id: serial("id").primaryKey(),
  equipmentId: integer("equipment_id").references(() => equipment.id),
  workOrderId: integer("work_order_id").references(() => maintenanceWorkOrders.id),
  maintenanceType: text("maintenance_type").notNull(), // 'predictive', 'preventive', 'corrective'
  description: text("description").notNull(),
  technician: text("technician").notNull(),
  duration: integer("duration").notNull(), // minutes
  cost: real("cost").notNull(),
  partsReplaced: text("parts_replaced"), // JSON array
  findings: text("findings"),
  recommendations: text("recommendations"),
  beforeCondition: text("before_condition"),
  afterCondition: text("after_condition"),
  effectiveness: real("effectiveness"), // 1-10 rating
  completedAt: timestamp("completed_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// AI Model Performance Tracking
export const aiModelPerformance = pgTable("ai_model_performance", {
  id: serial("id").primaryKey(),
  modelName: text("model_name").notNull(),
  modelVersion: text("model_version").notNull(),
  equipmentType: text("equipment_type").notNull(),
  trainingDate: timestamp("training_date").notNull(),
  accuracy: real("accuracy").notNull(),
  precision: real("precision").notNull(),
  recall: real("recall").notNull(),
  f1Score: real("f1_score").notNull(),
  falsePositiveRate: real("false_positive_rate").notNull(),
  falseNegativeRate: real("false_negative_rate").notNull(),
  predictionCount: integer("prediction_count").default(0),
  correctPredictions: integer("correct_predictions").default(0),
  isActive: boolean("is_active").default(true),
  hyperparameters: text("hyperparameters"), // JSON string
  featureImportance: text("feature_importance"), // JSON string
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Create insert schemas
export const insertEquipmentSchema = createInsertSchema(equipment).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSensorDataSchema = createInsertSchema(sensorData).omit({
  id: true,
  timestamp: true,
});

export const insertFailurePredictionSchema = createInsertSchema(failurePredictions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMaintenanceWorkOrderSchema = createInsertSchema(maintenanceWorkOrders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertMaintenanceHistorySchema = createInsertSchema(maintenanceHistory).omit({
  id: true,
  createdAt: true,
});

export const insertAiModelPerformanceSchema = createInsertSchema(aiModelPerformance).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Update schemas
export const updateEquipmentSchema = insertEquipmentSchema.partial();
export const updateFailurePredictionSchema = insertFailurePredictionSchema.partial();
export const updateMaintenanceWorkOrderSchema = insertMaintenanceWorkOrderSchema.partial();
export const updateAiModelPerformanceSchema = insertAiModelPerformanceSchema.partial();

// Type exports
export type Equipment = typeof equipment.$inferSelect;
export type InsertEquipment = z.infer<typeof insertEquipmentSchema>;
export type UpdateEquipment = z.infer<typeof updateEquipmentSchema>;
export type SensorData = typeof sensorData.$inferSelect;
export type InsertSensorData = z.infer<typeof insertSensorDataSchema>;
export type FailurePrediction = typeof failurePredictions.$inferSelect;
export type InsertFailurePrediction = z.infer<typeof insertFailurePredictionSchema>;
export type UpdateFailurePrediction = z.infer<typeof updateFailurePredictionSchema>;
export type MaintenanceWorkOrder = typeof maintenanceWorkOrders.$inferSelect;
export type InsertMaintenanceWorkOrder = z.infer<typeof insertMaintenanceWorkOrderSchema>;
export type UpdateMaintenanceWorkOrder = z.infer<typeof updateMaintenanceWorkOrderSchema>;
export type MaintenanceHistory = typeof maintenanceHistory.$inferSelect;
export type InsertMaintenanceHistory = z.infer<typeof insertMaintenanceHistorySchema>;
export type AiModelPerformance = typeof aiModelPerformance.$inferSelect;
export type InsertAiModelPerformance = z.infer<typeof insertAiModelPerformanceSchema>;
export type UpdateAiModelPerformance = z.infer<typeof updateAiModelPerformanceSchema>;
