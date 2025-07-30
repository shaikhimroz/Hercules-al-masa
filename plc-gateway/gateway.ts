import WebSocket from 'ws';
import express from 'express';
import cors from 'cors';
import { NodeS7 } from 'nodes7';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// PLC connection instance
const plc = new NodeS7();
let isConnected = false;

// WebSocket connection to cloud server
let cloudWs: WebSocket | null = null;
const CLOUD_URL = process.env.CLOUD_URL || 'wss://your-domain.com/gateway';
const GATEWAY_KEY = process.env.GATEWAY_KEY || 'your-secret-key';

// PLC configuration from local settings
const PLC_CONFIG = {
  host: process.env.PLC_IP || '192.168.1.10',
  port: parseInt(process.env.PLC_PORT || '102'),
  rack: parseInt(process.env.PLC_RACK || '0'),
  slot: parseInt(process.env.PLC_SLOT || '2'),
};

// Connect to PLC
function connectToPLC() {
  console.log('Connecting to PLC...', PLC_CONFIG);
  
  plc.initiateConnection({
    host: PLC_CONFIG.host,
    port: PLC_CONFIG.port,
    rack: PLC_CONFIG.rack,
    slot: PLC_CONFIG.slot,
  }, (err) => {
    if (err) {
      console.error('PLC connection failed:', err);
      isConnected = false;
      setTimeout(connectToPLC, 5000); // Retry after 5 seconds
    } else {
      console.log('PLC connected successfully');
      isConnected = true;
      notifyCloudStatus();
    }
  });
}

// Connect to cloud server
function connectToCloud() {
  console.log('Connecting to cloud server...', CLOUD_URL);
  
  cloudWs = new WebSocket(CLOUD_URL, {
    headers: {
      'X-Gateway-Key': GATEWAY_KEY,
      'X-Gateway-Id': process.env.GATEWAY_ID || 'gateway-001',
    }
  });

  cloudWs.on('open', () => {
    console.log('Connected to cloud server');
    notifyCloudStatus();
  });

  cloudWs.on('message', async (data) => {
    try {
      const message = JSON.parse(data.toString());
      await handleCloudMessage(message);
    } catch (error) {
      console.error('Error handling cloud message:', error);
    }
  });

  cloudWs.on('close', () => {
    console.log('Disconnected from cloud, reconnecting...');
    setTimeout(connectToCloud, 5000);
  });

  cloudWs.on('error', (error) => {
    console.error('Cloud WebSocket error:', error);
  });
}

// Handle messages from cloud
async function handleCloudMessage(message: any) {
  const { type, payload, requestId } = message;

  switch (type) {
    case 'READ_PLC':
      await handleReadRequest(payload, requestId);
      break;
    
    case 'WRITE_PLC':
      await handleWriteRequest(payload, requestId);
      break;
    
    case 'GET_STATUS':
      notifyCloudStatus();
      break;
    
    case 'CONFIG_UPDATE':
      updatePLCConfig(payload);
      break;
  }
}

// Read from PLC
async function handleReadRequest(addresses: any[], requestId: string) {
  if (!isConnected) {
    sendToCloud({
      type: 'READ_RESPONSE',
      requestId,
      error: 'PLC not connected',
    });
    return;
  }

  try {
    const values: any = {};
    
    // Add addresses to read list
    addresses.forEach(addr => {
      plc.addItems(addr.tag);
    });

    // Read values
    plc.readAllItems((err, data) => {
      if (err) {
        sendToCloud({
          type: 'READ_RESPONSE',
          requestId,
          error: err.message,
        });
      } else {
        sendToCloud({
          type: 'READ_RESPONSE',
          requestId,
          data,
        });
      }
    });
  } catch (error: any) {
    sendToCloud({
      type: 'READ_RESPONSE',
      requestId,
      error: error.message,
    });
  }
}

// Write to PLC
async function handleWriteRequest(writes: any[], requestId: string) {
  if (!isConnected) {
    sendToCloud({
      type: 'WRITE_RESPONSE',
      requestId,
      error: 'PLC not connected',
    });
    return;
  }

  try {
    const results: any[] = [];
    
    for (const write of writes) {
      plc.writeItems(write.tag, write.value, (err) => {
        results.push({
          tag: write.tag,
          success: !err,
          error: err?.message,
        });
      });
    }

    sendToCloud({
      type: 'WRITE_RESPONSE',
      requestId,
      results,
    });
  } catch (error: any) {
    sendToCloud({
      type: 'WRITE_RESPONSE',
      requestId,
      error: error.message,
    });
  }
}

// Send message to cloud
function sendToCloud(message: any) {
  if (cloudWs && cloudWs.readyState === WebSocket.OPEN) {
    cloudWs.send(JSON.stringify(message));
  }
}

// Notify cloud of gateway status
function notifyCloudStatus() {
  sendToCloud({
    type: 'STATUS_UPDATE',
    payload: {
      gatewayId: process.env.GATEWAY_ID || 'gateway-001',
      plcConnected: isConnected,
      plcConfig: PLC_CONFIG,
      timestamp: new Date().toISOString(),
    }
  });
}

// Update PLC configuration
function updatePLCConfig(config: any) {
  if (config.host) PLC_CONFIG.host = config.host;
  if (config.port) PLC_CONFIG.port = config.port;
  if (config.rack) PLC_CONFIG.rack = config.rack;
  if (config.slot) PLC_CONFIG.slot = config.slot;
  
  // Reconnect with new config
  plc.dropConnection();
  connectToPLC();
}

// Local HTTP API for configuration
app.get('/status', (req, res) => {
  res.json({
    plcConnected: isConnected,
    cloudConnected: cloudWs?.readyState === WebSocket.OPEN,
    plcConfig: PLC_CONFIG,
  });
});

app.post('/config', (req, res) => {
  updatePLCConfig(req.body);
  res.json({ success: true });
});

// Start gateway
const PORT = process.env.GATEWAY_PORT || 3001;
app.listen(PORT, () => {
  console.log(`PLC Gateway running on port ${PORT}`);
  connectToPLC();
  connectToCloud();
});

// Periodic data collection (optional)
setInterval(async () => {
  if (isConnected && cloudWs?.readyState === WebSocket.OPEN) {
    // Read critical addresses periodically
    const criticalAddresses = [
      'DB1999.DBD0',  // Order ID
      'DB1999.DBW38', // Batch ID
      // Add more addresses as needed
    ];
    
    plc.readAllItems((err, data) => {
      if (!err) {
        sendToCloud({
          type: 'PERIODIC_DATA',
          payload: {
            timestamp: new Date().toISOString(),
            data,
          }
        });
      }
    });
  }
}, 60000); // Every minute