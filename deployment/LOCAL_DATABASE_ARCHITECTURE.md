# Hercules SFMS - Cloud UI + Local Database Architecture

## Overview
This hybrid architecture provides the best of both worlds:
- **Cloud**: Hosts only the React UI (HTML/JS/CSS files)
- **Local**: Runs backend API, database, and PLC connection

## Architecture Benefits

### 1. **Security & Compliance**
- ✅ Production data stays on-premise
- ✅ Meets data residency requirements
- ✅ No sensitive data in cloud
- ✅ Full control over data

### 2. **Performance**
- ✅ Fast database queries (local)
- ✅ Real-time PLC data collection
- ✅ UI updates from cloud CDN
- ✅ Minimal internet bandwidth

### 3. **Reliability**
- ✅ Core functions work offline
- ✅ Only UI needs internet
- ✅ Data collection continues 24/7
- ✅ No cloud downtime impact

## Implementation

### 1. Cloud Deployment (Frontend Only)
Deploy to CDN service (Vercel, Netlify, CloudFlare):
```bash
# Build frontend
npm run build:client

# Deploy only the dist/public folder
# This contains static HTML, JS, CSS files
vercel --prod dist/public
```

### 2. Local Server Setup (Client PC)
```batch
# Install on Client PC
C:\hercules-local\
  ├── server/          # Express API
  ├── database/        # PostgreSQL data
  ├── gateway/         # PLC connection
  └── config.json      # Configuration
```

### 3. Configuration
**config.json** on Client PC:
```json
{
  "api": {
    "port": 5000,
    "cors": ["https://hercules.yourdomain.com"]
  },
  "database": {
    "host": "localhost",
    "port": 5432,
    "name": "hercules_sfms"
  },
  "plc": {
    "ip": "192.168.1.10",
    "port": 102
  }
}
```

### 4. Frontend API Configuration
**On cloud, configure API endpoint:**
```javascript
// .env.production
VITE_API_URL=http://localhost:5000/api
```

## Network Flow

```
1. User opens hercules.com
2. Browser loads UI from cloud
3. UI makes API calls to localhost:5000
4. Local server queries local database
5. Local server reads PLC via gateway
6. Data returned to browser
```

## Security Setup

### A. CORS Configuration
```javascript
// server/index.ts
app.use(cors({
  origin: ['https://hercules.yourdomain.com'],
  credentials: true
}));
```

### B. HTTPS for Local API (Optional)
```bash
# Generate self-signed certificate
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes

# Browser will need to accept certificate once
```

### C. Authentication
- Use JWT tokens
- Store in browser localStorage
- Validate on each API request

## Installation Script

**install-local-server.bat:**
```batch
@echo off
echo Installing Hercules Local Server...

REM Install PostgreSQL
echo Installing PostgreSQL...
postgresql-14.exe --mode unattended --unattendedmodeui none ^
  --servicename "PostgreSQL" --servicepassword "postgres" ^
  --superpassword "postgres" --serverport 5432

REM Create database
psql -U postgres -c "CREATE DATABASE hercules_sfms;"

REM Install Node dependencies
cd C:\hercules-local
npm install --production

REM Install as Windows service
npm install -g pm2 pm2-windows-startup
pm2 start server/index.js --name hercules-api
pm2 save
pm2-startup install

echo Installation complete!
echo Access the system at: https://hercules.yourdomain.com
```

## Advantages Over Full Cloud

| Aspect | Full Cloud | Cloud UI + Local DB |
|--------|------------|-------------------|
| Data Security | ⚠️ Data leaves facility | ✅ Data stays local |
| Performance | ⚠️ Internet latency | ✅ LAN speed |
| Reliability | ⚠️ Needs internet | ✅ Works offline |
| Compliance | ⚠️ May violate policies | ✅ Meets requirements |
| Cost | 💰 Monthly fees | ✅ One-time setup |
| Maintenance | ☁️ Cloud provider | 🏭 Local IT team |

## Multiple Sites

For multiple factories:
```
hercules.com → Factory A (localhost:5000)
hercules.com → Factory B (localhost:5000)
hercules.com → Factory C (localhost:5000)
```

Each factory has its own local server and database.

## Backup Strategy

**Automated daily backups:**
```batch
REM backup-database.bat
pg_dump hercules_sfms > backups\backup_%date%.sql
```

## This is the recommended architecture for industrial systems!