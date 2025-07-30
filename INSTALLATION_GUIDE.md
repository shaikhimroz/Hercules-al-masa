# Hercules SFMS - On-Premise Installation Guide

## System Requirements

### Hardware Requirements
- **CPU**: Minimum 4 cores, recommended 8 cores
- **RAM**: Minimum 8GB, recommended 16GB
- **Storage**: Minimum 50GB free space
- **Network**: Ethernet connection to PLC network

### Software Requirements
- **Operating System**: Ubuntu 20.04+ or Windows Server 2019+
- **Node.js**: Version 20.x (LTS)
- **PostgreSQL**: Version 14+ 
- **Git**: Version 2.x (for updates)

## Pre-Installation Checklist

- [ ] Server with static IP address on factory network
- [ ] Access to PLC network (same subnet or routable)
- [ ] PostgreSQL database server installed
- [ ] Node.js 20.x installed
- [ ] Port 5000 available for web server
- [ ] Port 102 accessible to PLC (S7 protocol)

## Installation Steps

### 1. Database Setup

1. Create PostgreSQL database and user:
```bash
sudo -u postgres psql
CREATE DATABASE hercules_sfms;
CREATE USER hercules_user WITH ENCRYPTED PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE hercules_sfms TO hercules_user;
\q
```

2. Import database schema:
```bash
# Set database URL environment variable
export DATABASE_URL="postgresql://hercules_user:your_secure_password@localhost:5432/hercules_sfms"

# Run database migrations
cd hercules-sfms
npm run db:push
```

3. Import initial data (optional):
```bash
psql -U hercules_user -d hercules_sfms -f seed-data.sql
```

### 2. Application Setup

1. Extract the project archive:
```bash
tar -xzf hercules-sfms-complete.tar.gz
cd hercules-sfms
```

2. Install dependencies:
```bash
npm install
```

3. Create environment configuration:
```bash
cp .env.example .env
```

4. Edit `.env` file with your settings:
```env
# Database Configuration
DATABASE_URL=postgresql://hercules_user:your_secure_password@localhost:5432/hercules_sfms

# Server Configuration
PORT=5000
NODE_ENV=production

# PLC Connection (configured via Admin panel)
# These are set through the web interface
```

### 3. Build Application

1. Build the production bundle:
```bash
npm run build
```

This creates optimized files in the `dist` directory.

### 4. PLC Network Configuration

1. Ensure server can reach PLC network:
```bash
# Test PLC connectivity (replace with your PLC IP)
ping 192.168.1.100
```

2. Firewall rules (if applicable):
```bash
# Allow S7 protocol port
sudo ufw allow 102/tcp

# Allow web server port
sudo ufw allow 5000/tcp
```

### 5. Running the Application

#### Option A: Direct Execution
```bash
# Start the application
NODE_ENV=production node dist/index.js
```

#### Option B: Using PM2 (Recommended)
```bash
# Install PM2 globally
npm install -g pm2

# Start application with PM2
pm2 start dist/index.js --name hercules-sfms

# Save PM2 configuration
pm2 save

# Setup auto-start on boot
pm2 startup
```

#### Option C: Systemd Service (Linux)
Create `/etc/systemd/system/hercules-sfms.service`:
```ini
[Unit]
Description=Hercules SFMS
After=network.target postgresql.service

[Service]
Type=simple
User=hercules
WorkingDirectory=/opt/hercules-sfms
Environment="NODE_ENV=production"
Environment="DATABASE_URL=postgresql://hercules_user:password@localhost:5432/hercules_sfms"
ExecStart=/usr/bin/node /opt/hercules-sfms/dist/index.js
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

Enable and start service:
```bash
sudo systemctl enable hercules-sfms
sudo systemctl start hercules-sfms
sudo systemctl status hercules-sfms
```

### 6. Initial Configuration

1. Access the application:
   - Open browser: `http://your-server-ip:5000`
   - Navigate to Admin panel

2. Configure PLC Connection:
   - Go to Admin → PLC/SCADA Connection
   - Enter your PLC details:
     - IP Address: Your PLC IP
     - Port: 102 (default for S7)
     - PLC Type: S7-1500 (or your model)
     - Rack: 0 (typical)
     - Slot: 2 (typical for CPU)
   - Click "Test Connection"
   - Save settings

3. Verify PLC Communication:
   - Navigate to Historical Reports
   - Check PLC Configuration tab
   - Confirm live readings are updating

## Security Recommendations

1. **Network Security**:
   - Place server in DMZ if accessing from office network
   - Use VPN for remote access
   - Implement firewall rules

2. **Application Security**:
   - Change default database passwords
   - Use HTTPS with SSL certificate
   - Implement user authentication (if needed)

3. **PLC Security**:
   - Limit PLC access to specific IP addresses
   - Use read-only access where possible
   - Monitor PLC communication logs

## Backup Procedures

1. **Database Backup**:
```bash
# Create backup
pg_dump -U hercules_user -d hercules_sfms > backup_$(date +%Y%m%d).sql

# Restore backup
psql -U hercules_user -d hercules_sfms < backup_20250130.sql
```

2. **Application Backup**:
```bash
# Backup configuration and uploads
tar -czf hercules-backup-$(date +%Y%m%d).tar.gz .env uploads/
```

## Maintenance

### Daily Checks
- Verify PLC connection status in Admin panel
- Check Historical Reports for data collection
- Monitor disk space usage

### Weekly Tasks
- Review system logs: `pm2 logs hercules-sfms`
- Check database size: `psql -c "SELECT pg_database_size('hercules_sfms');"`
- Verify backup completion

### Monthly Tasks
- Update Node.js dependencies (test first)
- Apply security patches
- Review PLC data retention policy

## Troubleshooting

### PLC Connection Issues
1. Check network connectivity to PLC
2. Verify PLC settings in Admin panel
3. Check firewall rules
4. Review PLC access permissions

### Database Connection Issues
1. Verify PostgreSQL is running: `sudo systemctl status postgresql`
2. Check DATABASE_URL environment variable
3. Test connection: `psql $DATABASE_URL -c "SELECT 1;"`

### Application Not Starting
1. Check logs: `pm2 logs hercules-sfms`
2. Verify port 5000 is available: `netstat -tlnp | grep 5000`
3. Check Node.js version: `node --version`

## Support Information

For technical support:
- Check application logs first
- Document error messages and screenshots
- Include PLC model and network configuration

## Updates and Upgrades

To update the application:
1. Backup database and configuration
2. Download new version
3. Stop application: `pm2 stop hercules-sfms`
4. Replace application files
5. Run database migrations if needed
6. Restart application: `pm2 restart hercules-sfms`

---

**Important**: Always test updates in a non-production environment first.