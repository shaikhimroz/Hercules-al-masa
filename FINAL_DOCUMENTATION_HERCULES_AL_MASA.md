# Hercules Al Masa - Smart Factory Management System (SFMS)
## Final Technical Documentation

---

# Table of Contents

1. [Executive Summary](#executive-summary)
2. [System Architecture](#system-architecture)
3. [Technical Specifications](#technical-specifications)
4. [Core Features](#core-features)
5. [PLC Integration](#plc-integration)
6. [Database Schema](#database-schema)
7. [API Reference](#api-reference)
8. [Deployment Guide](#deployment-guide)
9. [User Guide](#user-guide)
10. [Maintenance & Support](#maintenance-support)

---

## Executive Summary

**Hercules Al Masa SFMS** is an advanced industrial monitoring system designed for manufacturing environments with direct PLC integration. The system features a hybrid cloud-local architecture optimizing for data sovereignty, security, and real-time performance.

### Key Capabilities:
- **Cloud-hosted frontend** for universal access
- **Local backend/database** on client PC for data sovereignty
- **Direct PLC connectivity** using Siemens S7 protocols
- **Real-time monitoring** with cyberpunk-themed UI
- **Comprehensive reporting** with DB1999 integration

### System Components:
1. **Dashboard** - Production intelligence monitoring
2. **Historical Reports** - PLC data analytics with DB numbers
3. **Admin Panel** - System configuration and PLC settings

---

## System Architecture

### Hybrid Cloud-Local Design

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────┐
│   Cloud CDN     │     │   Client PC      │     │  Siemens    │
│                 │     │                  │     │  S7 PLC     │
│  React Frontend │────▶│  Express Backend │────▶│             │
│  (Vercel/CDN)  │ HTTP│  PostgreSQL DB   │ S7  │  DB1999     │
│                 │     │  PLC Gateway     │     │  Mix Line   │
└─────────────────┘     └──────────────────┘     └─────────────┘
     Public Access          Local Network          Factory Floor
```

### Technology Stack

#### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS with cyberpunk theme
- **UI Components**: shadcn/ui with Radix primitives
- **Charts**: Chart.js with react-chartjs-2
- **State Management**: TanStack Query v5
- **Routing**: Wouter

#### Backend
- **Runtime**: Node.js 20 with Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL 16 with Drizzle ORM
- **API**: RESTful with Zod validation
- **PLC Communication**: Siemens S7 protocol

#### Infrastructure
- **Frontend Hosting**: Vercel/Netlify/Cloudflare (CDN)
- **Backend Hosting**: Local Windows/Linux PC
- **Database**: Local PostgreSQL instance
- **Deployment**: Automated installers

---

## Technical Specifications

### System Requirements

#### Minimum Hardware
- **CPU**: Intel i3 or equivalent
- **RAM**: 8GB
- **Storage**: 20GB free space
- **Network**: Ethernet connection to PLC network

#### Software Requirements
- **OS**: Windows 10/11 or Ubuntu 20.04+
- **Node.js**: v20.x or higher
- **PostgreSQL**: v16.x
- **Browser**: Chrome/Edge/Firefox (latest)

### Performance Metrics
- **API Response Time**: <100ms (local)
- **Database Queries**: <50ms average
- **PLC Polling Rate**: 1-5 seconds configurable
- **Frontend Load Time**: <2 seconds
- **Data Retention**: Unlimited (local storage)

---

## Core Features

### 1. Dashboard Module

#### Production Intelligence
- **Real-time KPIs**: Production rate, efficiency, quality metrics
- **Interactive Charts**: Line, bar, gauge, and sparkline visualizations
- **Facility Monitoring**: 10 facility overview with status indicators
- **Alert System**: Color-coded severity levels

#### Key Metrics Tracked:
- Daily Production (units/day)
- Efficiency (%)
- Energy Usage (kWh)
- Quality Score
- Active Alerts
- Facility Status

### 2. Historical Reports Module

#### PLC Data Integration
```typescript
// DB1999 Structure (MASA Mix Line)
interface DB1999 {
  Order_ID: number;        // DInt at offset 0
  Order_Name: string;      // String[32] at offset 4
  Batch_ID: number;        // Int at offset 38
  Bins: Array<{           // 11 bins total
    BinName: string;      // String[4]
    MatCode: number;      // DInt
    MatName: string;      // String[25]
    Qty_SP: number;       // Real (setpoint)
    Qty_Out: number;      // Real (actual)
    Dosed: boolean;       // Bool
  }>;
}
```

#### Report Features:
- **Data Filtering**: By date, material, production line
- **Aggregation**: Sum/Average/Min/Max calculations
- **Critical Rule**: Only include records where `Dosed = true`
- **Export Options**: Excel, PDF, CSV formats
- **Visualization**: Trend analysis charts

### 3. Admin Panel

#### System Configuration
- **Logo Management**: Upload custom branding
- **SMTP Configuration**: Email server settings
- **Report Scheduling**: Automated daily reports
- **User Management**: Access control

#### PLC Configuration
```javascript
// Connection Settings
{
  ipAddress: "192.168.1.100",
  port: 102,
  rack: 0,
  slot: 2,
  plcType: "S7-1200",
  timeout: 5000,
  retryAttempts: 3
}
```

---

## PLC Integration

### Siemens S7 Protocol Implementation

#### Address Format
```
DB{number}.{type}{offset}
- DBW = Word (16-bit integer)
- DBD = Double word (32-bit float/dint)
- DBX = Bit (boolean)
- DBB = Byte (string)
```

#### Example Addresses:
- `DB1999.DBD0` - Order ID (DInt)
- `DB1999.DBB4` - Order Name (String)
- `DB1999.DBW38` - Batch ID (Int)
- `DB1999.DBD85` - Bin1 Qty_SP (Real)
- `DB1999.DBX134.0` - Bin1 Dosed (Bool)

### Data Collection Process

```javascript
// PLC Reading Cycle
async function collectPLCData() {
  // 1. Connect to PLC
  await plc.connect({
    host: '192.168.1.100',
    rack: 0,
    slot: 2
  });

  // 2. Read DB1999 block
  const data = await plc.readDataBlock(1999, 0, 1000);
  
  // 3. Parse data according to offsets
  const order = parseOrder(data);
  const bins = parseBins(data);
  
  // 4. Store in database (only if dosed = true)
  if (bins.some(b => b.Dosed)) {
    await storeProduction(order, bins);
  }
}
```

---

## Database Schema

### Core Tables

#### 1. plc_data_blocks
```sql
CREATE TABLE plc_data_blocks (
  id SERIAL PRIMARY KEY,
  db_number INTEGER NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  size INTEGER DEFAULT 1000,
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### 2. plc_addresses
```sql
CREATE TABLE plc_addresses (
  id SERIAL PRIMARY KEY,
  data_block_id INTEGER REFERENCES plc_data_blocks(id),
  name VARCHAR(100) NOT NULL,
  offset INTEGER NOT NULL,
  data_type VARCHAR(20) NOT NULL,
  length INTEGER,
  description TEXT,
  unit VARCHAR(20),
  access_type VARCHAR(10) DEFAULT 'read',
  plc_address VARCHAR(50) GENERATED ALWAYS AS (
    'DB' || db_number || '.' || 
    CASE data_type
      WHEN 'int' THEN 'DBW'
      WHEN 'float' THEN 'DBD'
      WHEN 'bool' THEN 'DBX'
      ELSE 'DBB'
    END || offset
  ) STORED
);
```

#### 3. plc_readings
```sql
CREATE TABLE plc_readings (
  id SERIAL PRIMARY KEY,
  address_id INTEGER REFERENCES plc_addresses(id),
  value TEXT NOT NULL,
  quality VARCHAR(20) DEFAULT 'good',
  timestamp TIMESTAMP DEFAULT NOW(),
  batch_id VARCHAR(50),
  dosed BOOLEAN DEFAULT false
);

-- Index for performance
CREATE INDEX idx_readings_dosed ON plc_readings(dosed);
CREATE INDEX idx_readings_timestamp ON plc_readings(timestamp);
```

#### 4. plc_connection_settings
```sql
CREATE TABLE plc_connection_settings (
  id SERIAL PRIMARY KEY,
  ip_address VARCHAR(15) NOT NULL,
  port INTEGER DEFAULT 102,
  rack INTEGER DEFAULT 0,
  slot INTEGER DEFAULT 2,
  plc_type VARCHAR(20) DEFAULT 'S7-1200',
  timeout INTEGER DEFAULT 5000,
  retry_attempts INTEGER DEFAULT 3,
  last_connected TIMESTAMP,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## API Reference

### Base URL
```
Local: http://localhost:5000/api
Production: http://CLIENT_PC_IP:5000/api
```

### Endpoints

#### PLC Configuration

**GET /api/plc/data-blocks**
```javascript
// Response
{
  "data": [
    {
      "id": 1,
      "db_number": 1999,
      "name": "MASA Mix Line",
      "description": "Production mixing data",
      "size": 1000
    }
  ]
}
```

**GET /api/plc/addresses**
```javascript
// Query params: ?dataBlockId=1
// Response
{
  "data": [
    {
      "id": 1,
      "name": "Order_ID",
      "offset": 0,
      "data_type": "dint",
      "plc_address": "DB1999.DBD0"
    }
  ]
}
```

**POST /api/plc/readings**
```javascript
// Request
{
  "addressId": 1,
  "value": "12345",
  "batchId": "BATCH-001",
  "dosed": true
}
```

#### Reports

**GET /api/plc/reports**
```javascript
// Query params: 
// ?startDate=2025-01-01&endDate=2025-01-31
// &material=MAT001&dosed=true

// Response
{
  "data": [
    {
      "date": "2025-01-15",
      "materialCode": "MAT001",
      "materialName": "Raw Material A",
      "totalQuantity": 1250.5,
      "avgQuantity": 125.05,
      "batchCount": 10
    }
  ]
}
```

#### Connection Test

**POST /api/plc/test-connection**
```javascript
// Request
{
  "ipAddress": "192.168.1.100",
  "port": 102,
  "rack": 0,
  "slot": 2
}

// Response
{
  "success": true,
  "message": "Connection successful",
  "plcInfo": {
    "type": "S7-1200",
    "firmware": "V4.5"
  }
}
```

---

## Deployment Guide

### Frontend Deployment (Vercel)

#### 1. Build Frontend
```bash
npm run build:client
```

#### 2. Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd dist/public
vercel --prod

# Follow prompts to get URL
# Example: https://hercules-almasa.vercel.app
```

#### 3. Configure Environment
Create `.env.production`:
```env
VITE_API_URL=http://localhost:5000
```

### Backend Deployment (Client PC)

#### Windows Installation

1. **Extract Package**
```cmd
# Extract hercules-sfms-local-deployment.tar.gz
tar -xzf hercules-sfms-local-deployment.tar.gz
cd hercules-sfms
```

2. **Run Installer**
```cmd
deployment\local-setup\install.bat
```

3. **Configure Environment**
Edit `.env`:
```env
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://postgres:HerculesAdmin2025@localhost:5432/hercules_sfms
CORS_ORIGIN=https://hercules-almasa.vercel.app
```

4. **Start Services**
```cmd
npm start
```

#### Linux Installation

1. **Install PostgreSQL**
```bash
sudo apt update
sudo apt install postgresql-16 nodejs npm
```

2. **Setup Database**
```bash
sudo -u postgres psql
CREATE DATABASE hercules_sfms;
CREATE USER hercules WITH PASSWORD 'HerculesAdmin2025';
GRANT ALL ON DATABASE hercules_sfms TO hercules;
```

3. **Install Application**
```bash
tar -xzf hercules-sfms-local-deployment.tar.gz
cd hercules-sfms
npm install
npm run db:push
```

4. **Create Service**
```bash
sudo nano /etc/systemd/system/hercules.service

[Unit]
Description=Hercules SFMS Backend
After=network.target postgresql.service

[Service]
Type=simple
User=hercules
WorkingDirectory=/opt/hercules-sfms
ExecStart=/usr/bin/node dist/index.js
Restart=always
Environment=NODE_ENV=production

[Install]
WantedBy=multi-user.target

# Enable and start
sudo systemctl enable hercules
sudo systemctl start hercules
```

### Network Configuration

#### Firewall Rules
```bash
# Windows
netsh advfirewall firewall add rule name="Hercules API" dir=in action=allow protocol=TCP localport=5000

# Linux
sudo ufw allow 5000/tcp
```

#### PLC Network Access
Ensure client PC is on same network as PLC or has routing configured.

---

## User Guide

### Accessing the System

1. **Local Access** (on client PC):
   - Open browser
   - Go to: `http://localhost:5000`

2. **Network Access** (other PCs):
   - Open browser
   - Go to: `http://CLIENT_PC_IP:5000`

3. **Cloud UI Access**:
   - Open browser on client PC
   - Go to: `https://hercules-almasa.vercel.app`

### Dashboard Navigation

#### Main Dashboard
- View all facility KPIs at a glance
- Monitor real-time production metrics
- Check alert status by severity
- Access quick filters for facilities

#### Historical Reports
1. Select date range
2. Choose materials or production lines
3. Apply filters (important: dosed = true)
4. View aggregated data
5. Export to Excel/PDF

#### Admin Panel
1. **PLC Settings**:
   - Enter PLC IP address
   - Configure connection parameters
   - Test connection
   
2. **Report Scheduling**:
   - Set daily report time
   - Configure email recipients
   - Select report content

### Common Operations

#### Viewing Production Data
```
Dashboard → Select Facility → View Details
- Real-time metrics update every 5 seconds
- Historical data available in charts
- Export options in top-right menu
```

#### Generating Reports
```
Historical Reports → Set Filters → Generate
- Date range is required
- Material filter is optional
- Always filters dosed = true
```

#### Configuring PLC
```
Admin → PLC Configuration → Connection Settings
- Enter IP: 192.168.1.100
- Port: 102 (default)
- Test connection before saving
```

---

## Maintenance & Support

### Daily Maintenance

#### Database Backup
```bash
# Automated daily backup
pg_dump hercules_sfms > backup_$(date +%Y%m%d).sql
```

#### Log Rotation
```bash
# Check logs
tail -f hercules.log

# Rotate weekly
mv hercules.log hercules_$(date +%Y%m%d).log
```

### Troubleshooting

#### Common Issues

**1. Cannot Connect to PLC**
- Check network connectivity: `ping 192.168.1.100`
- Verify PLC settings in Admin panel
- Check firewall rules
- Ensure PLC is in RUN mode

**2. Reports Show No Data**
- Verify PLC readings are being collected
- Check that materials have `dosed = true`
- Confirm date range contains data
- Check database connection

**3. Frontend Cannot Connect to API**
- Verify backend is running: `http://localhost:5000`
- Check CORS settings in .env
- Ensure firewall allows port 5000
- Check browser console for errors

#### Error Codes

| Code | Description | Solution |
|------|-------------|----------|
| PLC001 | Connection timeout | Check network/IP |
| PLC002 | Authentication failed | Verify PLC credentials |
| DB001 | Database connection lost | Restart PostgreSQL |
| API001 | CORS error | Update CORS_ORIGIN |

### Performance Optimization

#### Database Indexes
```sql
-- Add indexes for common queries
CREATE INDEX idx_readings_date ON plc_readings(timestamp);
CREATE INDEX idx_readings_material ON plc_readings(address_id, dosed);
```

#### PLC Polling Optimization
```javascript
// Adjust polling interval based on needs
const POLL_INTERVAL = process.env.PLC_POLL_INTERVAL || 5000;
```

### Support Information

**Version**: 2.0.0
**Release Date**: July 30, 2025
**Architecture**: Hybrid Cloud-Local
**License**: Proprietary

**Technical Contact**:
- System: Hercules SFMS
- Type: Industrial Monitoring System
- PLC: Siemens S7 Compatible

---

## Appendix

### A. Environment Variables

```env
# Backend (.env)
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://user:pass@localhost:5432/hercules_sfms
CORS_ORIGIN=https://your-frontend.vercel.app
PLC_POLL_INTERVAL=5000

# Frontend (.env.production)
VITE_API_URL=http://localhost:5000
```

### B. Default Credentials

```
PostgreSQL:
- Username: postgres
- Password: HerculesAdmin2025
- Database: hercules_sfms

Admin Panel:
- No authentication required (local access only)
```

### C. File Structure

```
hercules-sfms/
├── client/               # React frontend
│   ├── src/
│   │   ├── pages/       # Dashboard, Reports, Admin
│   │   ├── components/  # Reusable UI components
│   │   └── lib/         # Utilities
├── server/              # Express backend
│   ├── routes/          # API endpoints
│   ├── db.ts           # Database connection
│   └── index.ts        # Server entry
├── shared/              # Shared types
│   └── schema.ts       # Database schema
├── deployment/          # Deployment files
│   └── local-setup/    # Windows installer
└── package.json        # Dependencies
```

### D. Data Block Offsets Reference

```
DB1999 - MASA Mix Line Structure:
- Order_ID: 0 (DInt)
- Order_Name: 4 (String[32])
- Batch_ID: 38 (Int)
- Bin1_Base: 40
  - BinName: +0 (String[4])
  - MatCode: +6 (DInt)
  - MatName: +10 (String[25])
  - Qty_SP: +37 (Real)
  - Qty_Out: +41 (Real)
  - Dosed: +45 (Bool)
- Bin2_Base: 86 (Bin1_Base + 46)
- ... (continues for 11 bins)
- DBin_Reporting: 472
```

---

**End of Documentation**

*Document Version: 1.0*
*Last Updated: July 30, 2025*
*System: Hercules Al Masa SFMS*