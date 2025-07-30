# Hercules SFMS - Cloud + Gateway Architecture

## Overview
This setup allows you to:
1. Host Hercules SFMS on a cloud domain (e.g., hercules.yourdomain.com)
2. Access it from any browser
3. Connect to local PLCs through a gateway running on the client PC

## Architecture
```
[Cloud Server]
hercules.yourdomain.com
    ↕ WebSocket
[PLC Gateway]
Client PC
    ↕ S7 Protocol
[Siemens PLC]
Factory Network
```

## 1. Cloud Server Setup

### A. Deploy to Cloud Provider
Choose one:
- **Heroku**: Easy deployment with free tier
- **DigitalOcean**: $5/month droplet
- **AWS EC2**: t2.micro free tier
- **Google Cloud**: f1-micro free tier

### B. Environment Variables
Set these on your cloud server:
```env
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@cloud-db-host:5432/hercules_sfms
GATEWAY_SECRET_KEY=your-very-secure-secret-key-here
PORT=80
```

### C. Domain Configuration
Point your domain to the cloud server:
```
A Record: hercules.yourdomain.com → Cloud Server IP
```

## 2. PLC Gateway Setup (Client PC)

### A. Install Gateway on Client PC
```bash
# Create gateway directory
mkdir C:\hercules-gateway
cd C:\hercules-gateway

# Create package.json
npm init -y

# Install dependencies
npm install ws express cors nodes7 dotenv
npm install -D typescript @types/node @types/ws @types/express

# Copy gateway.ts file
# Create .env file
```

### B. Configure Gateway (.env)
```env
# Cloud connection
CLOUD_URL=wss://hercules.yourdomain.com/gateway
GATEWAY_KEY=your-very-secure-secret-key-here
GATEWAY_ID=factory-01-gateway

# PLC connection
PLC_IP=192.168.1.10
PLC_PORT=102
PLC_RACK=0
PLC_SLOT=2

# Local gateway port
GATEWAY_PORT=3001
```

### C. Run Gateway as Windows Service
```batch
# Install as Windows service using NSSM
nssm install HerculesGateway "C:\Program Files\nodejs\node.exe" "C:\hercules-gateway\gateway.js"
nssm set HerculesGateway AppDirectory "C:\hercules-gateway"
nssm set HerculesGateway Start SERVICE_AUTO_START
nssm start HerculesGateway
```

## 3. Usage Flow

### When user accesses hercules.yourdomain.com:
1. Browser loads the web application from cloud
2. Admin configures PLC settings in web interface
3. Web app sends commands to gateway via WebSocket
4. Gateway communicates with local PLC
5. Data flows back through gateway to cloud
6. Real-time updates appear in browser

## 4. Security Considerations

### Gateway Security
- Use strong GATEWAY_SECRET_KEY
- Implement IP whitelist for gateway connections
- Use HTTPS/WSS for all communications
- Rotate keys periodically

### Network Security
- Gateway PC should be in secure network segment
- Firewall rules to restrict PLC access
- VPN optional but recommended for extra security

## 5. Quick Start Commands

### Cloud Server
```bash
# Clone and setup
git clone [your-repo]
cd hercules-sfms
npm install
npm run build

# Set environment variables
export DATABASE_URL="..."
export GATEWAY_SECRET_KEY="..."

# Start server
npm start
```

### Client PC Gateway
```bash
# Start gateway
cd C:\hercules-gateway
node gateway.js

# Or with PM2
pm2 start gateway.js --name "plc-gateway"
pm2 save
```

## 6. Testing

### Test Gateway Connection
```bash
# From client PC
curl http://localhost:3001/status

# Should return:
{
  "plcConnected": true,
  "cloudConnected": true,
  "plcConfig": {...}
}
```

### Test from Browser
1. Open hercules.yourdomain.com
2. Go to Admin → PLC Configuration
3. Check "Gateway Status" indicator
4. Test PLC read/write operations

## 7. Troubleshooting

### Gateway not connecting to cloud
- Check CLOUD_URL in .env
- Verify GATEWAY_KEY matches cloud server
- Check firewall allows outbound WebSocket (port 443)

### PLC not accessible
- Verify PLC_IP is correct
- Check client PC can ping PLC
- Ensure S7 protocol port 102 is open
- Try Siemens TIA Portal to verify connectivity

### No real-time data
- Check gateway logs: `pm2 logs plc-gateway`
- Verify PLC addresses match configuration
- Test with manual read command

## 8. Multiple Factories

For multiple locations, run gateway on each site:
```env
# Factory 1
GATEWAY_ID=factory-01-gateway
PLC_IP=192.168.1.10

# Factory 2  
GATEWAY_ID=factory-02-gateway
PLC_IP=192.168.2.10
```

Cloud server automatically manages multiple gateways.