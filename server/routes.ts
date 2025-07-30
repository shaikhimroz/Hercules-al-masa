import type { Express } from "express";
import { createServer, type Server } from "http";
import { plcRouter } from "./routes/plc";
import { gatewayRouter, setupGatewayWebSocket } from "./routes/gateway";
import { WebSocketServer } from "ws";

export async function registerRoutes(app: Express): Promise<Server> {
  // PLC routes - the only routes needed for current system
  app.use("/api/plc", plcRouter);
  
  // Gateway routes for cloud-to-PLC bridge
  app.use("/api/gateway", gatewayRouter);

  const httpServer = createServer(app);
  
  // Setup WebSocket server for gateway connections
  const wss = new WebSocketServer({ 
    server: httpServer,
    path: "/gateway"
  });
  setupGatewayWebSocket(wss);
  
  return httpServer;
}