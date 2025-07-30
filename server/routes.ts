import type { Express } from "express";
import { createServer, type Server } from "http";
import { plcRouter } from "./routes/plc";

export async function registerRoutes(app: Express): Promise<Server> {
  // PLC routes - the only routes needed for current system
  app.use("/api/plc", plcRouter);

  const httpServer = createServer(app);
  
  return httpServer;
}