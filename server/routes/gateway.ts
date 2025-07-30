import { Router } from 'express';
import WebSocket from 'ws';
import { db } from '../db';
import { plcReadings, plcAddresses } from '@shared/schema';
import { eq } from 'drizzle-orm';

const gatewayRouter = Router();

// Connected gateways
const connectedGateways = new Map<string, WebSocket>();

// Pending requests to gateways
const pendingRequests = new Map<string, {
  resolve: (value: any) => void;
  reject: (reason?: any) => void;
  timeout: NodeJS.Timeout;
}>();

// Setup WebSocket server for gateway connections
export function setupGatewayWebSocket(wss: WebSocket.Server) {
  wss.on('connection', (ws, req) => {
    const gatewayKey = req.headers['x-gateway-key'] as string;
    const gatewayId = req.headers['x-gateway-id'] as string;

    // Validate gateway
    if (!gatewayKey || gatewayKey !== process.env.GATEWAY_SECRET_KEY) {
      ws.close(1008, 'Invalid gateway key');
      return;
    }

    console.log(`Gateway ${gatewayId} connected`);
    connectedGateways.set(gatewayId, ws);

    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data.toString());
        await handleGatewayMessage(gatewayId, message);
      } catch (error) {
        console.error('Error handling gateway message:', error);
      }
    });

    ws.on('close', () => {
      console.log(`Gateway ${gatewayId} disconnected`);
      connectedGateways.delete(gatewayId);
    });

    ws.on('error', (error) => {
      console.error(`Gateway ${gatewayId} error:`, error);
    });
  });
}

// Handle messages from gateway
async function handleGatewayMessage(gatewayId: string, message: any) {
  const { type, requestId, payload, data, error } = message;

  switch (type) {
    case 'STATUS_UPDATE':
      // Store gateway status in memory or database
      console.log(`Gateway ${gatewayId} status:`, payload);
      break;

    case 'READ_RESPONSE':
    case 'WRITE_RESPONSE':
      // Resolve pending request
      const pending = pendingRequests.get(requestId);
      if (pending) {
        clearTimeout(pending.timeout);
        if (error) {
          pending.reject(new Error(error));
        } else {
          pending.resolve(data);
        }
        pendingRequests.delete(requestId);
      }
      break;

    case 'PERIODIC_DATA':
      // Store periodic data in database
      await storePeriodicData(payload);
      break;
  }
}

// Store periodic PLC data
async function storePeriodicData(payload: any) {
  const { timestamp, data } = payload;
  
  try {
    // Get all active addresses
    const addresses = await db.select().from(plcAddresses).where(eq(plcAddresses.isActive, true));
    
    // Store readings for each address
    const readings = [];
    for (const addr of addresses) {
      const plcAddress = `DB${addr.dbId}.DB${addr.dataType === 'real' ? 'D' : addr.dataType === 'int' ? 'W' : 'X'}${addr.offset}`;
      if (data[plcAddress] !== undefined) {
        readings.push({
          addressId: addr.id,
          value: String(data[plcAddress]),
          quality: 'Good',
          timestamp: new Date(timestamp),
        });
      }
    }
    
    if (readings.length > 0) {
      await db.insert(plcReadings).values(readings);
    }
  } catch (error) {
    console.error('Error storing periodic data:', error);
  }
}

// Send request to gateway
function sendToGateway(gatewayId: string, message: any): Promise<any> {
  return new Promise((resolve, reject) => {
    const ws = connectedGateways.get(gatewayId);
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      reject(new Error('Gateway not connected'));
      return;
    }

    const requestId = `req-${Date.now()}-${Math.random()}`;
    const timeout = setTimeout(() => {
      pendingRequests.delete(requestId);
      reject(new Error('Gateway request timeout'));
    }, 30000); // 30 second timeout

    pendingRequests.set(requestId, { resolve, reject, timeout });
    
    ws.send(JSON.stringify({
      ...message,
      requestId,
    }));
  });
}

// API endpoints for PLC operations through gateway
gatewayRouter.get('/status', (req, res) => {
  const gateways = Array.from(connectedGateways.keys()).map(id => ({
    id,
    connected: true,
  }));
  
  res.json({
    totalGateways: gateways.length,
    gateways,
  });
});

gatewayRouter.post('/read', async (req, res) => {
  const { gatewayId, addresses } = req.body;
  
  try {
    const data = await sendToGateway(gatewayId, {
      type: 'READ_PLC',
      payload: addresses,
    });
    
    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

gatewayRouter.post('/write', async (req, res) => {
  const { gatewayId, writes } = req.body;
  
  try {
    const results = await sendToGateway(gatewayId, {
      type: 'WRITE_PLC',
      payload: writes,
    });
    
    res.json({ success: true, results });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export { gatewayRouter };