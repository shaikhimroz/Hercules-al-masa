import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFacilitySchema, insertMetricSchema, insertAlertSchema, insertDashboardWidgetSchema, insertAdminConfigSchema, insertMaterialSchema, updateMaterialSchema, insertStorageTankSchema, updateStorageTankSchema, insertBinMaterialSchema, updateBinMaterialSchema } from "@shared/schema";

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

  // Storage Tanks Management endpoints
  app.get("/api/storage-tanks", async (req, res) => {
    try {
      const tanks = await storage.getAllStorageTanks();
      res.json(tanks);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch storage tanks" });
    }
  });

  app.get("/api/storage-tanks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const tank = await storage.getStorageTank(id);
      
      if (!tank) {
        return res.status(404).json({ message: "Storage tank not found" });
      }
      
      res.json(tank);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch storage tank" });
    }
  });

  app.post("/api/storage-tanks", async (req, res) => {
    try {
      const tankData = insertStorageTankSchema.parse(req.body);
      const tank = await storage.createStorageTank(tankData);
      res.status(201).json(tank);
    } catch (error) {
      console.error('Storage tank creation error:', error);
      res.status(400).json({ message: "Invalid storage tank data" });
    }
  });

  app.patch("/api/storage-tanks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updateData = updateStorageTankSchema.parse(req.body);
      
      const tank = await storage.updateStorageTank(id, updateData);
      
      if (!tank) {
        return res.status(404).json({ message: "Storage tank not found" });
      }
      
      res.json(tank);
    } catch (error) {
      console.error('Storage tank update error:', error);
      res.status(400).json({ message: "Invalid storage tank update data" });
    }
  });

  app.delete("/api/storage-tanks/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await storage.deleteStorageTank(id);
      
      if (!deleted) {
        return res.status(404).json({ message: "Storage tank not found" });
      }
      
      res.json({ message: "Storage tank deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete storage tank" });
    }
  });

  // Bin Materials Management endpoints
  app.get("/api/bin-materials", async (req, res) => {
    try {
      const binMaterials = await storage.getAllBinMaterials();
      res.json(binMaterials);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch bin materials" });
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

  const httpServer = createServer(app);
  return httpServer;
}
