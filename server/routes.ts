import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { plcRouter } from "./routes/plc";
import { 
  insertFacilitySchema, insertMetricSchema, insertAlertSchema, 
  insertDashboardWidgetSchema, insertAdminConfigSchema, 
  insertMaterialSchema, updateMaterialSchema, 
  insertStorageBinSchema, updateStorageBinSchema,
  insertBinMaterialSchema, updateBinMaterialSchema,
  insertProductionOrderSchema, updateProductionOrderSchema, 
  insertRfidAssetSchema, updateRfidAssetSchema, 
  insertRfidReaderSchema, updateRfidReaderSchema, 
  insertRfidLocationHistorySchema,
  insertWeighbridgeTransactionSchema, insertWeighbridgeQueueSchema, insertWeighbridgeScaleSchema,
  insertTruckSchema, updateTruckSchema,
  insertDriverSchema, updateDriverSchema,
  insertTruckAssignmentSchema, insertTruckMaintenanceSchema, updateTruckMaintenanceSchema,
  insertEquipmentSchema, updateEquipmentSchema,
  insertSensorDataSchema,
  insertFailurePredictionSchema, updateFailurePredictionSchema,
  insertMaintenanceWorkOrderSchema, updateMaintenanceWorkOrderSchema,
  insertMaintenanceHistorySchema,
  insertAiModelPerformanceSchema, updateAiModelPerformanceSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Facilities endpoints
  app.get("/api/facilities", async (req, res) => {
    try {
      const facilities = await storage.getAllFacilities();
      res.json(facilities);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch facilities" });
    }
  });

  app.get("/api/facilities/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const facility = await storage.getFacility(id);
      
      if (!facility) {
        return res.status(404).json({ message: "Facility not found" });
      }
      
      res.json(facility);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch facility" });
    }
  });

  app.post("/api/facilities", async (req, res) => {
    try {
      const facilityData = insertFacilitySchema.parse(req.body);
      const facility = await storage.createFacility(facilityData);
      res.status(201).json(facility);
    } catch (error) {
      res.status(400).json({ message: "Invalid facility data" });
    }
  });

  // Metrics endpoints
  app.get("/api/facilities/:id/metrics", async (req, res) => {
    try {
      const facilityId = parseInt(req.params.id);
      const metrics = await storage.getFacilityMetrics(facilityId);
      res.json(metrics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch metrics" });
    }
  });

  app.post("/api/metrics", async (req, res) => {
    try {
      const metricData = insertMetricSchema.parse(req.body);
      const metric = await storage.createMetric(metricData);
      res.status(201).json(metric);
    } catch (error) {
      res.status(400).json({ message: "Invalid metric data" });
    }
  });

  // Alerts endpoints
  app.get("/api/alerts", async (req, res) => {
    try {
      const alerts = await storage.getAllAlerts();
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch alerts" });
    }
  });

  app.get("/api/facilities/:id/alerts", async (req, res) => {
    try {
      const facilityId = parseInt(req.params.id);
      const alerts = await storage.getFacilityAlerts(facilityId);
      res.json(alerts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch facility alerts" });
    }
  });

  app.post("/api/alerts", async (req, res) => {
    try {
      const alertData = insertAlertSchema.parse(req.body);
      const alert = await storage.createAlert(alertData);
      res.status(201).json(alert);
    } catch (error) {
      res.status(400).json({ message: "Invalid alert data" });
    }
  });

  app.patch("/api/alerts/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { isActive } = req.body;
      
      const alert = await storage.updateAlert(id, { isActive });
      
      if (!alert) {
        return res.status(404).json({ message: "Alert not found" });
      }
      
      res.json(alert);
    } catch (error) {
      res.status(500).json({ message: "Failed to update alert" });
    }
  });

  // Dashboard Widget endpoints
  app.get("/api/widgets", async (req, res) => {
    try {
      const widgets = await storage.getAllWidgets();
      res.json(widgets);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch widgets" });
    }
  });

  app.get("/api/widgets/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const widget = await storage.getWidget(id);
      
      if (!widget) {
        return res.status(404).json({ message: "Widget not found" });
      }
      
      res.json(widget);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch widget" });
    }
  });

  app.post("/api/widgets", async (req, res) => {
    try {
      const widgetData = insertDashboardWidgetSchema.parse(req.body);
      const widget = await storage.createWidget(widgetData);
      res.status(201).json(widget);
    } catch (error) {
      res.status(400).json({ message: "Invalid widget data" });
    }
  });

  app.patch("/api/widgets/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updateData = req.body;
      
      const widget = await storage.updateWidget(id, updateData);
      
      if (!widget) {
        return res.status(404).json({ message: "Widget not found" });
      }
      
      res.json(widget);
    } catch (error) {
      res.status(500).json({ message: "Failed to update widget" });
    }
  });

  app.put("/api/widgets/positions", async (req, res) => {
    try {
      const { widgets } = req.body;
      await storage.updateWidgetPositions(widgets);
      res.json({ message: "Widget positions updated successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to update widget positions" });
    }
  });

  app.delete("/api/widgets/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteWidget(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Widget not found" });
      }
      
      res.json({ message: "Widget deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete widget" });
    }
  });

  // Admin Configuration endpoints
  app.get("/api/admin/config", async (req, res) => {
    try {
      const { type } = req.query;
      let configs;
      
      if (type && typeof type === 'string') {
        configs = await storage.getAdminConfigsByType(type);
      } else {
        configs = await storage.getAllAdminConfigs();
      }
      
      res.json(configs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch admin configurations" });
    }
  });

  app.post("/api/admin/config", async (req, res) => {
    try {
      const configData = insertAdminConfigSchema.parse(req.body);
      const config = await storage.createAdminConfig(configData);
      res.status(201).json(config);
    } catch (error) {
      res.status(400).json({ message: "Invalid admin configuration data" });
    }
  });

  app.patch("/api/admin/config/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updateData = req.body;
      
      const config = await storage.updateAdminConfig(id, updateData);
      
      if (!config) {
        return res.status(404).json({ message: "Admin configuration not found" });
      }
      
      res.json(config);
    } catch (error) {
      res.status(500).json({ message: "Failed to update admin configuration" });
    }
  });

  app.delete("/api/admin/config/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteAdminConfig(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Admin configuration not found" });
      }
      
      res.json({ message: "Admin configuration deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete admin configuration" });
    }
  });

  // Enhanced widgets endpoints for dashboard editor
  app.post("/api/widgets/bulk", async (req, res) => {
    try {
      const { widgets } = req.body;
      
      // Clear existing widgets and save new ones
      const existingWidgets = await storage.getAllWidgets();
      for (const widget of existingWidgets) {
        await storage.deleteWidget(widget.id);
      }
      
      // Save new widgets
      for (const widget of widgets) {
        const widgetData = insertDashboardWidgetSchema.parse(widget);
        await storage.createWidget(widgetData);
      }
      
      res.json({ success: true, count: widgets.length });
    } catch (error) {
      console.error('Error saving widgets:', error);
      res.status(400).json({ error: 'Failed to save widgets' });
    }
  });

  // Dashboard aggregation endpoints
  app.get("/api/dashboard/overview", async (req, res) => {
    try {
      const facilities = await storage.getAllFacilities();
      const alerts = await storage.getAllAlerts();
      
      const overview = {
        totalFacilities: facilities.length,
        operationalCount: facilities.filter((f: any) => f.status === 'operational').length,
        warningCount: facilities.filter((f: any) => f.status === 'warning').length,
        offlineCount: facilities.filter((f: any) => f.status === 'offline').length,
        totalProduction: facilities.reduce((sum: number, f: any) => sum + f.dailyProduction, 0),
        averageEfficiency: facilities.reduce((sum: number, f: any) => sum + f.efficiency, 0) / facilities.length,
        activeAlerts: alerts.filter((a: any) => a.isActive).length,
        criticalAlerts: alerts.filter((a: any) => a.isActive && a.severity === 'critical').length,
      };
      
      res.json(overview);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard overview" });
    }
  });

  // Materials Management endpoints
  app.get("/api/materials", async (req, res) => {
    try {
      const materials = await storage.getAllMaterials();
      res.json(materials);
    } catch (error) {
      console.error('Materials API error:', error);
      res.status(500).json({ message: "Failed to fetch materials", error: error.message });
    }
  });

  app.get("/api/materials/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const material = await storage.getMaterial(id);
      
      if (!material) {
        return res.status(404).json({ message: "Material not found" });
      }
      
      res.json(material);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch material" });
    }
  });

  app.post("/api/materials", async (req, res) => {
    try {
      const materialData = insertMaterialSchema.parse(req.body);
      const material = await storage.createMaterial(materialData);
      res.status(201).json(material);
    } catch (error) {
      console.error('Material creation error:', error);
      res.status(400).json({ message: "Invalid material data" });
    }
  });

  app.patch("/api/materials/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updateData = updateMaterialSchema.parse(req.body);
      
      const material = await storage.updateMaterial(id, updateData);
      
      if (!material) {
        return res.status(404).json({ message: "Material not found" });
      }
      
      res.json(material);
    } catch (error) {
      console.error('Material update error:', error);
      res.status(400).json({ message: "Invalid material update data" });
    }
  });

  app.delete("/api/materials/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteMaterial(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Material not found" });
      }
      
      res.json({ message: "Material deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete material" });
    }
  });

  // Storage Bins endpoints
  app.get("/api/storage-bins", async (req, res) => {
    try {
      const bins = await storage.getAllStorageBins();
      res.json(bins);
    } catch (error) {
      console.error('Storage bins API error:', error);
      res.status(500).json({ message: "Failed to fetch storage bins", error: error.message });
    }
  });

  app.get("/api/storage-bins/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const bin = await storage.getStorageBin(id);
      
      if (!bin) {
        return res.status(404).json({ message: "Storage bin not found" });
      }
      
      res.json(bin);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch storage bin" });
    }
  });

  app.post("/api/storage-bins", async (req, res) => {
    try {
      const binData = insertStorageBinSchema.parse(req.body);
      const bin = await storage.createStorageBin(binData);
      res.status(201).json(bin);
    } catch (error) {
      console.error('Storage bin creation error:', error);
      res.status(400).json({ message: "Invalid storage bin data" });
    }
  });

  app.patch("/api/storage-bins/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updateData = updateStorageBinSchema.parse(req.body);
      
      const bin = await storage.updateStorageBin(id, updateData);
      
      if (!bin) {
        return res.status(404).json({ message: "Storage bin not found" });
      }
      
      res.json(bin);
    } catch (error) {
      console.error('Storage bin update error:', error);
      res.status(400).json({ message: "Invalid storage bin update data" });
    }
  });

  app.delete("/api/storage-bins/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteStorageBin(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Storage bin not found" });
      }
      
      res.json({ message: "Storage bin deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete storage bin" });
    }
  });

  // Bin Materials endpoints
  app.get("/api/bin-materials", async (req, res) => {
    try {
      const binMaterials = await storage.getAllBinMaterials();
      res.json(binMaterials);
    } catch (error) {
      console.error('Bin materials API error:', error);
      res.status(500).json({ message: "Failed to fetch bin materials", error: error.message });
    }
  });

  app.get("/api/bin-materials/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const binMaterial = await storage.getBinMaterial(id);
      
      if (!binMaterial) {
        return res.status(404).json({ message: "Bin material not found" });
      }
      
      res.json(binMaterial);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bin material" });
    }
  });

  app.post("/api/bin-materials", async (req, res) => {
    try {
      const binMaterialData = insertBinMaterialSchema.parse(req.body);
      const binMaterial = await storage.createBinMaterial(binMaterialData);
      res.status(201).json(binMaterial);
    } catch (error) {
      console.error('Bin material creation error:', error);
      res.status(400).json({ message: "Invalid bin material data" });
    }
  });

  app.patch("/api/bin-materials/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updateData = updateBinMaterialSchema.parse(req.body);
      
      const binMaterial = await storage.updateBinMaterial(id, updateData);
      
      if (!binMaterial) {
        return res.status(404).json({ message: "Bin material not found" });
      }
      
      res.json(binMaterial);
    } catch (error) {
      console.error('Bin material update error:', error);
      res.status(400).json({ message: "Invalid bin material update data" });
    }
  });

  app.delete("/api/bin-materials/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteBinMaterial(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Bin material not found" });
      }
      
      res.json({ message: "Bin material deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete bin material" });
    }
  });

  // Production Orders endpoints
  app.get("/api/production-orders", async (req, res) => {
    try {
      const orders = await storage.getAllProductionOrders();
      res.json(orders);
    } catch (error) {
      console.error('Production orders API error:', error);
      res.status(500).json({ message: "Failed to fetch production orders", error: error.message });
    }
  });

  app.get("/api/production-orders/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const order = await storage.getProductionOrder(id);
      
      if (!order) {
        return res.status(404).json({ message: "Production order not found" });
      }
      
      res.json(order);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch production order" });
    }
  });

  app.post("/api/production-orders", async (req, res) => {
    try {
      const orderData = insertProductionOrderSchema.parse(req.body);
      const order = await storage.createProductionOrder(orderData);
      res.status(201).json(order);
    } catch (error) {
      console.error('Production order creation error:', error);
      res.status(400).json({ message: "Invalid production order data" });
    }
  });

  app.patch("/api/production-orders/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updateData = updateProductionOrderSchema.parse(req.body);
      
      const order = await storage.updateProductionOrder(id, updateData);
      
      if (!order) {
        return res.status(404).json({ message: "Production order not found" });
      }
      
      res.json(order);
    } catch (error) {
      console.error('Production order update error:', error);
      res.status(400).json({ message: "Invalid production order update data" });
    }
  });

  app.delete("/api/production-orders/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteProductionOrder(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Production order not found" });
      }
      
      res.json({ message: "Production order deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete production order" });
    }
  });

  // RFID Assets endpoints
  app.get("/api/rfid-assets", async (req, res) => {
    try {
      const assets = await storage.getAllRfidAssets();
      res.json(assets);
    } catch (error) {
      console.error('RFID assets API error:', error);
      res.status(500).json({ message: "Failed to fetch RFID assets", error: error.message });
    }
  });

  app.get("/api/rfid-assets/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const asset = await storage.getRfidAsset(id);
      
      if (!asset) {
        return res.status(404).json({ message: "RFID asset not found" });
      }
      
      res.json(asset);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch RFID asset" });
    }
  });

  app.post("/api/rfid-assets", async (req, res) => {
    try {
      const assetData = insertRfidAssetSchema.parse(req.body);
      const asset = await storage.createRfidAsset(assetData);
      res.status(201).json(asset);
    } catch (error) {
      console.error('RFID asset creation error:', error);
      res.status(400).json({ message: "Invalid RFID asset data" });
    }
  });

  app.patch("/api/rfid-assets/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updateData = updateRfidAssetSchema.parse(req.body);
      
      const asset = await storage.updateRfidAsset(id, updateData);
      
      if (!asset) {
        return res.status(404).json({ message: "RFID asset not found" });
      }
      
      res.json(asset);
    } catch (error) {
      console.error('RFID asset update error:', error);
      res.status(400).json({ message: "Invalid RFID asset update data" });
    }
  });

  app.delete("/api/rfid-assets/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteRfidAsset(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "RFID asset not found" });
      }
      
      res.json({ message: "RFID asset deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete RFID asset" });
    }
  });

  // RFID Readers endpoints
  app.get("/api/rfid-readers", async (req, res) => {
    try {
      const readers = await storage.getAllRfidReaders();
      res.json(readers);
    } catch (error) {
      console.error('RFID readers API error:', error);
      res.status(500).json({ message: "Failed to fetch RFID readers", error: error.message });
    }
  });

  app.post("/api/rfid-readers", async (req, res) => {
    try {
      const readerData = insertRfidReaderSchema.parse(req.body);
      const reader = await storage.createRfidReader(readerData);
      res.status(201).json(reader);
    } catch (error) {
      console.error('RFID reader creation error:', error);
      res.status(400).json({ message: "Invalid RFID reader data" });
    }
  });

  // Weighbridge Management Routes
  app.get("/api/weighbridge-transactions", async (req, res) => {
    try {
      const transactions = await storage.getAllWeighbridgeTransactions();
      res.json(transactions);
    } catch (error) {
      console.error('Error fetching weighbridge transactions:', error);
      res.status(500).json({ error: 'Failed to fetch weighbridge transactions' });
    }
  });

  app.get("/api/weighbridge-transactions/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const transaction = await storage.getWeighbridgeTransaction(id);
      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }
      res.json(transaction);
    } catch (error) {
      console.error('Error fetching weighbridge transaction:', error);
      res.status(500).json({ error: 'Failed to fetch weighbridge transaction' });
    }
  });

  app.post("/api/weighbridge-transactions", async (req, res) => {
    try {
      const transaction = await storage.createWeighbridgeTransaction(req.body);
      res.status(201).json(transaction);
    } catch (error) {
      console.error('Error creating weighbridge transaction:', error);
      res.status(400).json({ error: 'Failed to create weighbridge transaction' });
    }
  });

  app.patch("/api/weighbridge-transactions/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const transaction = await storage.updateWeighbridgeTransaction(id, req.body);
      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }
      res.json(transaction);
    } catch (error) {
      console.error('Error updating weighbridge transaction:', error);
      res.status(400).json({ error: 'Failed to update weighbridge transaction' });
    }
  });

  app.delete("/api/weighbridge-transactions/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteWeighbridgeTransaction(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Transaction not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting weighbridge transaction:', error);
      res.status(500).json({ error: 'Failed to delete weighbridge transaction' });
    }
  });

  // Weighbridge Queue Routes
  app.get("/api/weighbridge-queues", async (req, res) => {
    try {
      const queues = await storage.getAllWeighbridgeQueues();
      res.json(queues);
    } catch (error) {
      console.error('Error fetching weighbridge queues:', error);
      res.status(500).json({ error: 'Failed to fetch weighbridge queues' });
    }
  });

  app.post("/api/weighbridge-queues", async (req, res) => {
    try {
      const queue = await storage.createWeighbridgeQueue(req.body);
      res.status(201).json(queue);
    } catch (error) {
      console.error('Error creating weighbridge queue:', error);
      res.status(400).json({ error: 'Failed to create weighbridge queue' });
    }
  });

  app.patch("/api/weighbridge-queues/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const queue = await storage.updateWeighbridgeQueue(id, req.body);
      if (!queue) {
        return res.status(404).json({ error: 'Queue entry not found' });
      }
      res.json(queue);
    } catch (error) {
      console.error('Error updating weighbridge queue:', error);
      res.status(400).json({ error: 'Failed to update weighbridge queue' });
    }
  });

  app.delete("/api/weighbridge-queues/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteWeighbridgeQueue(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Queue entry not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting weighbridge queue:', error);
      res.status(500).json({ error: 'Failed to delete weighbridge queue' });
    }
  });

  // Weighbridge Scale Routes
  app.get("/api/weighbridge-scales", async (req, res) => {
    try {
      const scales = await storage.getAllWeighbridgeScales();
      res.json(scales);
    } catch (error) {
      console.error('Error fetching weighbridge scales:', error);
      res.status(500).json({ error: 'Failed to fetch weighbridge scales' });
    }
  });

  app.post("/api/weighbridge-scales", async (req, res) => {
    try {
      const scale = await storage.createWeighbridgeScale(req.body);
      res.status(201).json(scale);
    } catch (error) {
      console.error('Error creating weighbridge scale:', error);
      res.status(400).json({ error: 'Failed to create weighbridge scale' });
    }
  });

  app.patch("/api/weighbridge-scales/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const scale = await storage.updateWeighbridgeScale(id, req.body);
      if (!scale) {
        return res.status(404).json({ error: 'Scale not found' });
      }
      res.json(scale);
    } catch (error) {
      console.error('Error updating weighbridge scale:', error);
      res.status(400).json({ error: 'Failed to update weighbridge scale' });
    }
  });

  // Truck Management Routes
  app.get("/api/trucks", async (req, res) => {
    try {
      const trucks = await storage.getAllTrucks();
      res.json(trucks);
    } catch (error) {
      console.error('Error fetching trucks:', error);
      res.status(500).json({ error: 'Failed to fetch trucks' });
    }
  });

  app.get("/api/trucks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const truck = await storage.getTruck(id);
      if (!truck) {
        return res.status(404).json({ error: 'Truck not found' });
      }
      res.json(truck);
    } catch (error) {
      console.error('Error fetching truck:', error);
      res.status(500).json({ error: 'Failed to fetch truck' });
    }
  });

  app.post("/api/trucks", async (req, res) => {
    try {
      const truck = await storage.createTruck(req.body);
      res.status(201).json(truck);
    } catch (error) {
      console.error('Error creating truck:', error);
      res.status(400).json({ error: 'Failed to create truck' });
    }
  });

  app.patch("/api/trucks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const truck = await storage.updateTruck(id, req.body);
      if (!truck) {
        return res.status(404).json({ error: 'Truck not found' });
      }
      res.json(truck);
    } catch (error) {
      console.error('Error updating truck:', error);
      res.status(400).json({ error: 'Failed to update truck' });
    }
  });

  app.delete("/api/trucks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteTruck(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Truck not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting truck:', error);
      res.status(500).json({ error: 'Failed to delete truck' });
    }
  });

  // Driver Management Routes
  app.get("/api/drivers", async (req, res) => {
    try {
      const drivers = await storage.getAllDrivers();
      res.json(drivers);
    } catch (error) {
      console.error('Error fetching drivers:', error);
      res.status(500).json({ error: 'Failed to fetch drivers' });
    }
  });

  app.post("/api/drivers", async (req, res) => {
    try {
      const driver = await storage.createDriver(req.body);
      res.status(201).json(driver);
    } catch (error) {
      console.error('Error creating driver:', error);
      res.status(400).json({ error: 'Failed to create driver' });
    }
  });

  app.patch("/api/drivers/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const driver = await storage.updateDriver(id, req.body);
      if (!driver) {
        return res.status(404).json({ error: 'Driver not found' });
      }
      res.json(driver);
    } catch (error) {
      console.error('Error updating driver:', error);
      res.status(400).json({ error: 'Failed to update driver' });
    }
  });

  // Truck Assignment Routes
  app.get("/api/truck-assignments", async (req, res) => {
    try {
      const assignments = await storage.getAllTruckAssignments();
      res.json(assignments);
    } catch (error) {
      console.error('Error fetching truck assignments:', error);
      res.status(500).json({ error: 'Failed to fetch truck assignments' });
    }
  });

  app.post("/api/truck-assignments", async (req, res) => {
    try {
      const assignment = await storage.createTruckAssignment(req.body);
      res.status(201).json(assignment);
    } catch (error) {
      console.error('Error creating truck assignment:', error);
      res.status(400).json({ error: 'Failed to create truck assignment' });
    }
  });

  // Truck Maintenance Routes
  app.get("/api/truck-maintenance", async (req, res) => {
    try {
      const maintenance = await storage.getAllTruckMaintenance();
      res.json(maintenance);
    } catch (error) {
      console.error('Error fetching truck maintenance:', error);
      res.status(500).json({ error: 'Failed to fetch truck maintenance' });
    }
  });

  app.post("/api/truck-maintenance", async (req, res) => {
    try {
      const maintenance = await storage.createTruckMaintenance(req.body);
      res.status(201).json(maintenance);
    } catch (error) {
      console.error('Error creating truck maintenance:', error);
      res.status(400).json({ error: 'Failed to create truck maintenance' });
    }
  });

  // ==================== PREDICTIVE MAINTENANCE AI ENDPOINTS ====================

  // Equipment endpoints
  app.get("/api/equipment", async (req, res) => {
    try {
      const equipment = await storage.getAllEquipment();
      res.json(equipment);
    } catch (error) {
      console.error('Equipment API error:', error);
      res.status(500).json({ message: "Failed to fetch equipment", error: error.message });
    }
  });

  app.get("/api/equipment/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const equipment = await storage.getEquipment(id);
      
      if (!equipment) {
        return res.status(404).json({ message: "Equipment not found" });
      }
      
      res.json(equipment);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch equipment" });
    }
  });

  app.post("/api/equipment", async (req, res) => {
    try {
      const equipmentData = insertEquipmentSchema.parse(req.body);
      const equipment = await storage.createEquipment(equipmentData);
      res.status(201).json(equipment);
    } catch (error) {
      console.error('Equipment creation error:', error);
      res.status(400).json({ message: "Invalid equipment data" });
    }
  });

  // Failure Predictions endpoints
  app.get("/api/failure-predictions", async (req, res) => {
    try {
      const predictions = await storage.getAllFailurePredictions();
      res.json(predictions);
    } catch (error) {
      console.error('Failure predictions API error:', error);
      res.status(500).json({ message: "Failed to fetch failure predictions", error: error.message });
    }
  });

  app.get("/api/failure-predictions/active", async (req, res) => {
    try {
      const predictions = await storage.getActiveFailurePredictions();
      res.json(predictions);
    } catch (error) {
      console.error('Active failure predictions API error:', error);
      res.status(500).json({ message: "Failed to fetch active failure predictions", error: error.message });
    }
  });

  app.post("/api/failure-predictions", async (req, res) => {
    try {
      const predictionData = insertFailurePredictionSchema.parse(req.body);
      const prediction = await storage.createFailurePrediction(predictionData);
      res.status(201).json(prediction);
    } catch (error) {
      console.error('Failure prediction creation error:', error);
      res.status(400).json({ message: "Invalid failure prediction data" });
    }
  });

  // Maintenance Work Orders endpoints
  app.get("/api/maintenance-work-orders", async (req, res) => {
    try {
      const workOrders = await storage.getAllMaintenanceWorkOrders();
      res.json(workOrders);
    } catch (error) {
      console.error('Maintenance work orders API error:', error);
      res.status(500).json({ message: "Failed to fetch maintenance work orders", error: error.message });
    }
  });

  app.post("/api/maintenance-work-orders", async (req, res) => {
    try {
      const workOrderData = insertMaintenanceWorkOrderSchema.parse(req.body);
      const workOrder = await storage.createMaintenanceWorkOrder(workOrderData);
      res.status(201).json(workOrder);
    } catch (error) {
      console.error('Maintenance work order creation error:', error);
      res.status(400).json({ message: "Invalid maintenance work order data" });
    }
  });

  // AI Analysis endpoint - Core predictive maintenance functionality
  app.post("/api/equipment/:id/analyze", async (req, res) => {
    try {
      const equipmentId = parseInt(req.params.id);
      const equipment = await storage.getEquipment(equipmentId);
      
      if (!equipment) {
        return res.status(404).json({ message: "Equipment not found" });
      }

      // Generate realistic sensor data for demo
      const { generateRealisticSensorData, predictiveMaintenanceAI } = await import('./ai-service');
      const sensorReadings = generateRealisticSensorData(equipment.type, equipment.healthScore || 85);

      const equipmentData = {
        equipmentId: equipment.equipmentId,
        name: equipment.name,
        type: equipment.type as any,
        manufacturer: equipment.manufacturer,
        model: equipment.model,
        operatingHours: equipment.operatingHours || 0,
        lastMaintenanceDate: equipment.lastMaintenanceDate || new Date(),
        criticality: equipment.criticality as any,
        specifications: equipment.specifications ? JSON.parse(equipment.specifications) : {}
      };

      // Perform AI analysis
      const prediction = await predictiveMaintenanceAI.analyzeSensorData(sensorReadings, equipmentData);
      
      // Save prediction to database
      await storage.createFailurePrediction({
        equipmentId: equipmentId,
        predictionType: prediction.predictionType,
        failureProbability: prediction.failureProbability,
        confidenceLevel: prediction.confidenceLevel,
        timeToFailure: prediction.timeToFailure,
        riskLevel: prediction.riskLevel,
        rootCause: prediction.rootCause,
        recommendations: JSON.stringify(prediction.recommendations),
        contributingFactors: JSON.stringify(prediction.contributingFactors),
        sensorAnalysis: prediction.sensorAnalysis,
        predictionModel: prediction.predictionModel,
        modelAccuracy: prediction.modelAccuracy
      });

      res.json(prediction);
    } catch (error) {
      console.error('AI analysis error:', error);
      res.status(500).json({ message: "AI analysis failed", error: error.message });
    }
  });

  // PLC Configuration Routes
  app.use('/api/plc', plcRouter);

  const httpServer = createServer(app);
  return httpServer;
}
