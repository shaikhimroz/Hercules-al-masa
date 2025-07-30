# Hercules SFMS - Factory Deployment Package

## Package Contents

Your deployment package (`hercules-sfms-complete-[timestamp].tar.gz`) contains:

### Core Application
- Complete source code for Hercules SFMS v2.0
- Frontend (React + TypeScript)
- Backend (Express + PostgreSQL)
- PLC communication modules

### Documentation
- `INSTALLATION_GUIDE.md` - Detailed step-by-step installation
- `DEPLOYMENT_CHECKLIST.md` - Quick reference checklist
- `ARCHITECTURE.md` - System architecture details

### Configuration
- `.env.example` - Environment configuration template
- `ecosystem.config.js` - PM2 process manager config
- Database migration scripts

### Utilities
- `quick-install.sh` - Automated installation script
- `start-production.sh` - Production startup script
- Database export/import tools

## Quick Deployment Steps

1. **Transfer Package to Factory Server**
   ```bash
   scp hercules-sfms-complete-*.tar.gz user@factory-server:/opt/
   ```

2. **Extract Package**
   ```bash
   cd /opt
   tar -xzf hercules-sfms-complete-*.tar.gz
   cd hercules-sfms-complete-*
   ```

3. **Run Quick Install**
   ```bash
   ./quick-install.sh
   ```

4. **Configure Database**
   - Edit `.env` file with your PostgreSQL credentials
   - Create database: `CREATE DATABASE hercules_sfms;`
   - Run migrations: `npm run db:push`

5. **Configure PLC Connection**
   - Start application: `./start-production.sh`
   - Open browser: `http://your-server-ip:5000`
   - Go to Admin → PLC/SCADA Connection
   - Enter your PLC details (IP, port 102, etc.)

## Network Requirements

- Server must be on same network as PLC or have routed access
- Port 102 (S7 protocol) must be accessible to PLC
- Port 5000 for web interface (can be changed in .env)

## PLC Configuration Example

For MASA DB1999 (your current setup):
- IP Address: [Your PLC IP]
- Port: 102
- PLC Type: S7-1500
- Rack: 0
- Slot: 2

## Support Files

The package includes everything needed for:
- Siemens S7 PLC communication
- DB1999 MASA Mix Line integration
- Real-time data monitoring
- Historical report generation
- Admin configuration interface

## Minimum Server Requirements

- Ubuntu 20.04+ or Windows Server 2019+
- 8GB RAM (16GB recommended)
- 4 CPU cores
- 50GB storage
- PostgreSQL 14+
- Node.js 20.x

## Post-Installation

After successful installation:
1. Verify PLC connection in Admin panel
2. Check Live Readings are updating
3. Configure report schedules
4. Set up automated backups

## Troubleshooting

Common issues and solutions are documented in `INSTALLATION_GUIDE.md`

---

**Package Size**: ~488KB (compressed)
**Build Date**: [Current timestamp]
**Version**: Hercules SFMS v2.0