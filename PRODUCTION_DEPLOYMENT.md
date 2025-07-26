# Production Deployment Guide - S7 PLC Integration

This guide explains how to deploy the Fakieh Water Management System with real Siemens PLC connectivity.

## Prerequisites

### Hardware Requirements
- Siemens S7-300, S7-400, or S7-1200/1500 series PLCs
- Ethernet connectivity to PLCs
- Industrial network infrastructure (preferably isolated VLAN)

### Network Configuration
- PLC IP addresses configured and accessible
- Port 102 open for S7 communication
- Firewall rules configured for industrial network

## Installation Steps

### 1. Install S7 Communication Library

Choose one of these production-ready Node.js libraries:

**Option A: node-snap7 (Recommended)**
```bash
npm install node-snap7
```

**Option B: nodes7**
```bash
npm install nodes7
```

### 2. Configure Environment Variables

Create a `.env.production` file with your PLC network settings:

```env
# Primary Treatment Line PLC
PRIMARY_PLC_HOST=192.168.1.100
PRIMARY_PLC_PORT=102
PRIMARY_PLC_RACK=0
PRIMARY_PLC_SLOT=1

# Secondary Treatment Line PLC  
SECONDARY_PLC_HOST=192.168.1.101
SECONDARY_PLC_PORT=102
SECONDARY_PLC_RACK=0
SECONDARY_PLC_SLOT=1

# Filtration System PLC
FILTRATION_PLC_HOST=192.168.1.102
FILTRATION_PLC_PORT=102
FILTRATION_PLC_RACK=0
FILTRATION_PLC_SLOT=1

# Connection Settings
PLC_TIMEOUT=5000
PLC_RETRY_ATTEMPTS=3
PLC_RETRY_DELAY=2000
```

### 3. Replace Mock Functions

#### In Engineering Page (`client/src/pages/water-system/Engineering.tsx`)

Replace the mock functions with API calls:

```typescript
// Replace mockPLCRead function
const readFromPLC = async (address: string, dataType: string): Promise<string> => {
  const [dbPart, offsetPart] = address.split('.')
  const dbNumber = parseInt(dbPart.replace('DB', ''))
  const offset = parseInt(offsetPart.replace(/[A-Z]/g, ''))

  const response = await fetch('/api/plc/read', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      plcName: 'primary_line', // Determine based on DB number
      dbNumber,
      offset,
      dataType: dataType.toLowerCase()
    })
  })

  const result = await response.json()  
  if (!result.success) throw new Error(result.error)
  
  return result.value
}

// Replace mockPLCWrite function
const writeToPLC = async (address: string, value: string, dataType: string): Promise<boolean> => {
  const [dbPart, offsetPart] = address.split('.')
  const dbNumber = parseInt(dbPart.replace('DB', ''))
  const offset = parseInt(offsetPart.replace(/[A-Z]/g, ''))

  const response = await fetch('/api/plc/write', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      plcName: 'primary_line', // Determine based on DB number
      dbNumber,
      offset,
      dataType: dataType.toLowerCase(),
      value
    })
  })

  const result = await response.json()
  return result.success
}
```

### 4. Update Server Routes

Add PLC routes to your Express server (`server/index.ts`):

```typescript
import plcRoutes from './routes/plc'
import { initializePLCConnections } from './plc/s7-integration'

// Initialize PLC connections on server start
async function startServer() {
  try {
    // Initialize PLC connections
    await initializePLCConnections()
    
    // Add PLC routes
    app.use('/api/plc', plcRoutes)
    
    // Start server
    app.listen(port, () => {
      console.log(`Server running on port ${port}`)
      console.log('PLC integration active')
    })
    
  } catch (error) {
    console.error('Failed to start server with PLC integration:', error)
    process.exit(1)
  }
}

startServer()
```

### 5. Production Library Integration

#### Using node-snap7

Update `server/plc/s7-integration.ts` to use the real library:

```typescript
// Remove mock implementation and add:
import * as snap7 from 'node-snap7'

export class S7PLCClient extends EventEmitter {
  private client: any

  async connect(): Promise<boolean> {
    try {
      this.client = new snap7.S7Client()
      
      return new Promise((resolve, reject) => {
        this.client.ConnectTo(
          this.config.host,
          this.config.rack,
          this.config.slot,
          (err: any) => {
            if (err) {
              console.error('PLC connection failed:', err)
              reject(err)
            } else {
              this.connected = true
              console.log(`✅ Connected to PLC at ${this.config.host}`)
              resolve(true)
            }
          }
        )
      })
    } catch (error) {
      console.error('PLC connection error:', error)
      return false
    }
  }

  async readPLC(request: S7ReadRequest): Promise<string> {
    const dataSize = this.getDataSize(request.dataType)
    const buffer = Buffer.alloc(dataSize)
    
    return new Promise((resolve, reject) => {
      this.client.DBRead(
        request.dbNumber,
        request.offset,
        dataSize,
        buffer,
        (err: any) => {
          if (err) {
            reject(new Error(`PLC read failed: ${err}`))
          } else {
            const value = this.parseValue(buffer, request.dataType)
            resolve(value)
          }
        }
      )
    })
  }

  async writePLC(request: S7WriteRequest): Promise<boolean> {
    const buffer = this.formatValue(request.value, request.dataType)
    
    return new Promise((resolve, reject) => {
      this.client.DBWrite(
        request.dbNumber,
        request.offset,
        buffer.length,
        buffer,
        (err: any) => {
          if (err) {
            reject(new Error(`PLC write failed: ${err}`))
          } else {
            resolve(true)
          }
        }
      )
    })
  }
}
```

## Testing & Validation

### 1. Network Connectivity Test
```bash
# Test PLC reachability
ping 192.168.1.100
telnet 192.168.1.100 102
```

### 2. API Testing
```bash
# Test connection
curl -X POST http://localhost:5000/api/plc/test-connection \
  -H "Content-Type: application/json" \
  -d '{"host": "192.168.1.100", "rack": 0, "slot": 1}'

# Test read operation
curl -X POST http://localhost:5000/api/plc/read \
  -H "Content-Type: application/json" \
  -d '{"plcName": "primary_line", "dbNumber": 100, "offset": 0, "dataType": "float"}'
```

### 3. Production Checklist

- [ ] PLC network connectivity verified
- [ ] S7 library installed and configured
- [ ] Environment variables set
- [ ] Mock functions replaced with API calls
- [ ] Error handling implemented
- [ ] Connection monitoring active
- [ ] Security measures in place
- [ ] Logging configured for production
- [ ] Backup/failover procedures documented

## Security Considerations

1. **Network Isolation**: Use dedicated industrial network VLAN
2. **Access Control**: Implement authentication for write operations
3. **Audit Logging**: Log all PLC read/write operations
4. **Rate Limiting**: Prevent excessive PLC communication
5. **Encryption**: Use VPN for remote access to industrial network

## Monitoring & Maintenance

1. **Connection Health**: Monitor PLC connection status
2. **Performance Metrics**: Track read/write response times
3. **Error Rates**: Monitor communication failures
4. **Automated Alerts**: Notify on connection loss
5. **Regular Testing**: Scheduled connectivity verification

## Troubleshooting

### Common Issues

**Connection Timeout**
- Verify PLC IP address and port
- Check network connectivity
- Ensure PLC is powered and operational

**Authentication Errors**
- Verify rack and slot numbers
- Check PLC CPU configuration
- Ensure S7 communication is enabled

**Data Format Errors**
- Verify data types match PLC configuration
- Check byte ordering (big-endian vs little-endian)
- Validate offset calculations

This completes the production deployment setup for real Siemens PLC integration.