import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFacilitySchema, insertMetricSchema, insertAlertSchema, insertDashboardWidgetSchema, insertAdminConfigSchema, insertMaterialSchema, updateMaterialSchema, insertProductionOrderSchema, updateProductionOrderSchema, insertRfidAssetSchema, updateRfidAssetSchema, insertRfidReaderSchema, updateRfidReaderSchema, insertRfidLocationHistorySchema } from "@shared/schema";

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
      res.status(500).json({ message: "Failed to fetch materials" });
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

  // Production Orders endpoints
  app.get("/api/production-orders", async (req, res) => {
    try {
      const orders = await storage.getAllProductionOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch production orders" });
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
      res.status(500).json({ message: "Failed to fetch RFID assets" });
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
      res.status(500).json({ message: "Failed to fetch RFID readers" });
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

  const httpServer = createServer(app);
  return httpServer;
}
