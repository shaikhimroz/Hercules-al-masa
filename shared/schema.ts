import { pgTable, text, serial, integer, boolean, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// PLC Data Blocks
export const plcDataBlocks = pgTable("plc_data_blocks", {
  id: serial("id").primaryKey(),
  dbNumber: integer("db_number").notNull().unique(),
  description: text("description").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// PLC Addresses  
export const plcAddresses = pgTable("plc_addresses", {
  id: serial("id").primaryKey(),
  dbId: integer("db_id").references(() => plcDataBlocks.id),
  offset: integer("offset").notNull(),
  dataType: text("data_type").notNull(), // 'bool', 'int', 'dint', 'real', 'string'
  length: integer("length").notNull().default(1),
  tagName: text("tag_name").notNull(),
  description: text("description").notNull(),
  unit: text("unit"),
  orderId: text("order_id"),
  batchId: text("batch_id"),
  materialCode: text("material_code"),
  readInterval: integer("read_interval").notNull().default(5000), // milliseconds
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// PLC Readings
export const plcReadings = pgTable("plc_readings", {
  id: serial("id").primaryKey(),
  addressId: integer("address_id").references(() => plcAddresses.id),
  value: text("value").notNull(),
  quality: text("quality").notNull().default('Good'), // 'Good', 'Bad', 'Uncertain'
  timestamp: timestamp("timestamp").defaultNow(),
});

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

// Schemas
export const insertPlcDataBlockSchema = createInsertSchema(plcDataBlocks).omit({
  id: true,
  createdAt: true,
});

export const updatePlcDataBlockSchema = insertPlcDataBlockSchema.partial();

export const insertPlcAddressSchema = createInsertSchema(plcAddresses).omit({
  id: true,
  createdAt: true,
});

export const updatePlcAddressSchema = insertPlcAddressSchema.partial();

export const insertPlcReadingSchema = createInsertSchema(plcReadings).omit({
  id: true,
  timestamp: true,
});

export const insertPlcConnectionSettingsSchema = createInsertSchema(plcConnectionSettings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  isConnected: true,
  lastConnectionTest: true,
});

export const updatePlcConnectionSettingsSchema = insertPlcConnectionSettingsSchema.partial();

// Type exports
export type PlcDataBlock = typeof plcDataBlocks.$inferSelect;
export type InsertPlcDataBlock = z.infer<typeof insertPlcDataBlockSchema>;
export type UpdatePlcDataBlock = z.infer<typeof updatePlcDataBlockSchema>;

export type PlcAddress = typeof plcAddresses.$inferSelect;
export type InsertPlcAddress = z.infer<typeof insertPlcAddressSchema>;
export type UpdatePlcAddress = z.infer<typeof updatePlcAddressSchema>;

export type PlcReading = typeof plcReadings.$inferSelect;
export type InsertPlcReading = z.infer<typeof insertPlcReadingSchema>;

export type PlcConnectionSettings = typeof plcConnectionSettings.$inferSelect;
export type InsertPlcConnectionSettings = z.infer<typeof insertPlcConnectionSettingsSchema>;
export type UpdatePlcConnectionSettings = z.infer<typeof updatePlcConnectionSettingsSchema>;