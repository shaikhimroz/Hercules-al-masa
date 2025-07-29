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
export type UpdateTruckMaintenance = z.infer<typeof updateTruckMaintenanceSchema>;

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
  binLocation: text("bin_location"),
  binCapacity: real("bin_capacity"),
  binType: text("bin_type"), // 'standard', 'hazmat', 'refrigerated', 'bulk'
  warehouseZone: text("warehouse_zone"),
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
  binId: integer("bin_id").references(() => storageBins.id),
  materialId: integer("material_id").references(() => materials.id),
  hrActive: boolean("hr_active").default(true),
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
  unit: text("unit").notNull().default('kg'),
  currentQuantity: real("current_quantity").notNull().default(0),
  progress: real("progress").notNull().default(0), // Percentage 0-100
  status: text("status").notNull().default('queued'), // 'queued', 'running', 'paused', 'completed', 'stopped'
  priority: text("priority").notNull().default('normal'), // 'low', 'normal', 'high', 'urgent'
  recipeId: text("recipe_id"), // Reference to recipe if using recipes
  estimatedDuration: integer("estimated_duration"), // Minutes
  actualDuration: integer("actual_duration"), // Minutes
  startTime: timestamp("start_time"),
  endTime: timestamp("end_time"),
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
  assetType: text("asset_type").notNull(), // 'material_batch', 'container', 'equipment', 'pallet', 'tool'
  assetName: text("asset_name").notNull(),
  assetCode: text("asset_code").notNull(),
  currentLocation: text("current_location").notNull(),
  zone: text("zone"), // 'receiving', 'storage', 'production', 'shipping', 'maintenance'
  status: text("status").notNull().default('active'), // 'active', 'inactive', 'maintenance', 'lost'
  materialId: integer("material_id").references(() => materials.id),
  productionOrderId: integer("production_order_id").references(() => productionOrders.id),
  weight: real("weight"),
  quantity: real("quantity"),
  unit: text("unit"),
  temperature: real("temperature"),
  humidity: real("humidity"),
  batteryLevel: real("battery_level"), // For active RFID tags
  lastSeen: timestamp("last_seen").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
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
  location: text("location").notNull(),
  zone: text("zone").notNull(),
  readerType: text("reader_type").notNull(), // 'fixed', 'handheld', 'portal'
  frequency: text("frequency"), // '125kHz', '13.56MHz', '433MHz', '860-960MHz'
  range: real("range"), // Detection range in meters
  status: text("status").notNull().default('online'), // 'online', 'offline', 'maintenance'
  lastPing: timestamp("last_ping").defaultNow(),
  ipAddress: text("ip_address"),
  firmware: text("firmware"),
  isActive: boolean("is_active").default(true),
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
