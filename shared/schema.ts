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

export const insertMaterialSchema = createInsertSchema(materials).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateMaterialSchema = insertMaterialSchema.partial();

export type Material = typeof materials.$inferSelect;
export type InsertMaterial = z.infer<typeof insertMaterialSchema>;
export type UpdateMaterial = z.infer<typeof updateMaterialSchema>;

// Storage Tanks Management
export const storageTanks = pgTable("storage_tanks", {
  id: serial("id").primaryKey(),
  tankId: text("tank_id").notNull().unique(), // e.g., 'SILO-01'
  name: text("name").notNull(), // e.g., 'Silo #1'
  material: text("material").notNull(),
  capacity: real("capacity").notNull().default(0), // Maximum capacity
  current: real("current").notNull().default(0), // Current level
  temperature: real("temperature").default(0),
  humidity: real("humidity").default(0),
  status: text("status").notNull().default('Online'), // 'Online', 'Warning', 'Offline'
  utilization: real("utilization").notNull().default(0), // Percentage
  location: text("location"),
  lastUpdated: timestamp("last_updated").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Bin Materials Configuration
export const binMaterials = pgTable("bin_materials", {
  id: serial("id").primaryKey(),
  binName: text("bin_name").notNull().unique(),
  materialName: text("material_name").notNull(),
  materialCode: text("material_code").notNull(),
  hlActive: boolean("hl_active").default(false),
  lockActive: boolean("lock_active").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertStorageTankSchema = createInsertSchema(storageTanks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  lastUpdated: true,
});

export const updateStorageTankSchema = insertStorageTankSchema.partial();

export const insertBinMaterialSchema = createInsertSchema(binMaterials).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const updateBinMaterialSchema = insertBinMaterialSchema.partial();

export type StorageTank = typeof storageTanks.$inferSelect;
export type InsertStorageTank = z.infer<typeof insertStorageTankSchema>;
export type UpdateStorageTank = z.infer<typeof updateStorageTankSchema>;

export type BinMaterial = typeof binMaterials.$inferSelect;
export type InsertBinMaterial = z.infer<typeof insertBinMaterialSchema>;
export type UpdateBinMaterial = z.infer<typeof updateBinMaterialSchema>;
