# Hercules SFMS - Client PC Web Deployment Guide

## Prerequisites
- Windows 10/11 or Linux
- Static IP address or hostname
- PostgreSQL installed
- Node.js 20.x installed
- 5GB free disk space

## 1. Network Requirements

### Ports to Open
- **5000**: Web application (HTTP)
- **5432**: PostgreSQL (if remote database)
- **102**: PLC communication (S7 protocol)

### Windows Firewall Configuration
```powershell
# Run as Administrator
netsh advfirewall firewall add rule name="Hercules SFMS Web" dir=in action=allow protocol=TCP localport=5000
netsh advfirewall firewall add rule name="Hercules SFMS PLC" dir=in action=allow protocol=TCP localport=102
```

### Linux Firewall (ufw)
```bash
sudo ufw allow 5000/tcp
sudo ufw allow 102/tcp
sudo ufw reload
```

## 2. Domain Access Configuration

### Option 1: Local Network Access (Simplest)
Users can access via:
- `http://192.168.1.100:5000` (IP address)
- `http://client-pc-name:5000` (computer name)

### Option 2: Custom Local Domain
Edit hosts file on each user's PC:

**Windows:** `C:\Windows\System32\drivers\etc\hosts`
**Linux/Mac:** `/etc/hosts`

Add:
```
192.168.1.100  hercules.local
```

Then access via: `http://hercules.local:5000`

### Option 3: Corporate DNS
Ask IT to create DNS entry:
```
hercules.company.local → 192.168.1.100
```

## 3. Installation Steps

### A. Extract and Install
```bash
# Extract package
tar -xzf hercules-sfms-deployment.tar.gz
cd hercules-sfms

# Install dependencies
npm install

# Build for production
npm run build
```

### B. Configure Environment
Create `.env` file:
```env
NODE_ENV=production
DATABASE_URL=postgresql://hercules_user:password@localhost:5432/hercules_sfms
PORT=5000
```

### C. Initialize Database
```bash
# Create database
createdb hercules_sfms

# Push schema
npm run db:push

# Import sample data (optional)
psql hercules_sfms < seed-plc-data.sql
```

## 4. Auto-Start Configuration

### Windows (Using PM2)
1. Install PM2 globally:
   ```cmd
   npm install -g pm2
   npm install -g pm2-windows-startup
   ```

2. Start application:
   ```cmd
   pm2 start npm --name "hercules-sfms" -- start
   pm2 save
   pm2-startup install
   ```

3. Configure Windows Task Scheduler (Alternative):
   - Open Task Scheduler
   - Create Basic Task
   - Trigger: "When computer starts"
   - Action: Start program
   - Program: `C:\Program Files\nodejs\node.exe`
   - Arguments: `C:\hercules-sfms\dist\index.js`
   - Start in: `C:\hercules-sfms`

### Linux (systemd)
Run the provided script:
```bash
chmod +x deployment/linux-service-setup.sh
./deployment/linux-service-setup.sh
```

## 5. Security Considerations

### Basic Authentication (Optional)
Add to `.env`:
```env
BASIC_AUTH_USER=admin
BASIC_AUTH_PASS=secure_password
```

### HTTPS Setup (Recommended)
1. Generate self-signed certificate:
   ```bash
   openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes
   ```

2. Update server configuration to use HTTPS

### Network Isolation
- Place client PC in DMZ or separate VLAN
- Use firewall rules to restrict access
- Implement VPN for remote access

## 6. Accessing the System

After setup, users can access:

### From Same Network
- `http://hercules.local:5000` (if configured)
- `http://192.168.1.100:5000` (direct IP)
- `http://client-pc-name:5000` (NetBIOS name)

### From Remote/Internet (Not Recommended)
- Configure port forwarding on router
- Use Dynamic DNS service
- Implement VPN for secure access

## 7. Troubleshooting

### Application won't start
```bash
# Check logs
pm2 logs hercules-sfms
# or
journalctl -u hercules-sfms -f
```

### Can't access from other PCs
1. Check firewall rules
2. Verify IP address: `ipconfig` (Windows) or `ip addr` (Linux)
3. Test connectivity: `ping 192.168.1.100`
4. Check if service is running: `netstat -an | findstr 5000`

### Database connection fails
```bash
# Test PostgreSQL connection
psql -U hercules_user -d hercules_sfms -c "SELECT 1"
```

## 8. Maintenance

### Backup Database
```bash
# Daily backup script
pg_dump hercules_sfms > backup_$(date +%Y%m%d).sql
```

### Update Application
```bash
pm2 stop hercules-sfms
git pull origin main  # or extract new package
npm install
npm run build
pm2 restart hercules-sfms
```

### Monitor Performance
- CPU/Memory: `pm2 monit`
- Logs: `pm2 logs`
- Database size: `SELECT pg_database_size('hercules_sfms')`

## Quick Start Commands

```bash
# Windows (PowerShell as Admin)
cd C:\hercules-sfms
npm install
npm run build
pm2 start npm --name "hercules-sfms" -- start
pm2 save
pm2-startup install

# Access at: http://localhost:5000
```

## Support

For issues:
1. Check error logs in `/logs` or PM2 logs
2. Verify all services are running
3. Test PLC connectivity from Admin panel
4. Ensure database is accessible