# Hercules SFMS - Complete Deployment Guide
## Cloud UI + Local Database Architecture

This guide covers deploying Hercules SFMS with:
- **Frontend**: Hosted on cloud domain (hercules.com)
- **Backend + Database**: Running on client PC
- **Result**: Secure, fast, reliable industrial system

---

## 📋 Prerequisites

### On Client PC:
- Windows 10/11 or Windows Server 2019+
- 8GB RAM minimum
- 50GB free disk space
- Administrator access
- Network access to PLCs

### Software to Install:
1. **Node.js 20.x LTS**
   - Download: https://nodejs.org/
   - Choose "20.x.x LTS" version
   - Use default installation options

2. **PostgreSQL 14+**
   - Download: https://www.postgresql.org/download/windows/
   - Remember the password you set for 'postgres' user
   - Default port: 5432

3. **Git** (optional, for updates)
   - Download: https://git-scm.com/download/win

---

## 🚀 Step 1: Deploy Frontend to Cloud

### Option A: Deploy to Vercel (Recommended - Free)
```bash
# Install Vercel CLI
npm install -g vercel

# Build frontend only
npm run build:client

# Deploy to Vercel
cd dist/public
vercel --prod

# Follow prompts to:
# - Create account (if needed)
# - Choose project name
# - Get your URL: https://hercules-sfms.vercel.app
```

### Option B: Deploy to Netlify (Also Free)
```bash
# Build frontend
npm run build:client

# Drag and drop dist/public folder to:
# https://app.netlify.com/drop

# Get your URL: https://hercules-sfms.netlify.app
```

### Option C: Your Own Domain
1. Build: `npm run build:client`
2. Upload `dist/public/*` to your web hosting
3. Point domain to hosting

---

## 🖥️ Step 2: Install Local Server on Client PC

### 1. Download Package
Copy these files to client PC:
- `hercules-sfms-local.tar.gz`
- `install.bat`

### 2. Run Installer
```batch
# Right-click install.bat → Run as Administrator
# Follow the prompts
```

The installer will:
- ✅ Check for Node.js and PostgreSQL
- ✅ Extract application files to C:\HerculesSFMS
- ✅ Install dependencies
- ✅ Create database
- ✅ Configure environment
- ✅ Create desktop shortcuts

### 3. Configure Environment
Edit `C:\HerculesSFMS\.env`:
```env
# Change this to your cloud domain
CORS_ORIGIN=https://hercules-sfms.vercel.app

# Database (installer sets this)
DATABASE_URL=postgresql://postgres:password@localhost:5432/hercules_sfms

# Generate new secret key
GATEWAY_SECRET_KEY=your-very-long-random-string-here
```

---

## 🔧 Step 3: Configure Frontend API Endpoint

### For Development Testing:
No changes needed - defaults to http://localhost:5000

### For Production:
Before building frontend, create `.env.production`:
```env
VITE_API_URL=http://localhost:5000
```

This tells the frontend to make API calls to the local server.

---

## ▶️ Step 4: Start the System

### On Client PC:

#### Using Desktop Shortcuts:
- Double-click **"Hercules SFMS - Start"** on desktop

#### Using Command Line:
```batch
cd C:\HerculesSFMS
start-server.bat
```

#### Verify Server is Running:
1. Open browser on client PC
2. Go to http://localhost:5000
3. You should see the API response

### Check Logs:
- Desktop shortcut: **"Hercules SFMS - Logs"**
- Or run: `C:\HerculesSFMS\view-logs.bat`

---

## 🌐 Step 5: Access the System

### From Client PC:
1. Open Chrome/Firefox
2. Go to your cloud URL (e.g., https://hercules-sfms.vercel.app)
3. The UI loads from cloud
4. API calls go to localhost:5000

### From Other PCs on Same Network:
1. Open browser
2. Go to cloud URL
3. **Note**: They need access to client PC on port 5000

### Configure Firewall (if needed):
```batch
# Run as Administrator
netsh advfirewall firewall add rule name="Hercules API" dir=in action=allow protocol=TCP localport=5000
```

---

## 🔌 Step 6: Configure PLC Connection

1. Access the system from browser
2. Go to **Admin → PLC Configuration**
3. Enter PLC details:
   - IP Address: (e.g., 192.168.1.10)
   - Port: 102 (default for S7)
   - Rack: 0
   - Slot: 2
4. Click **Test Connection**
5. Save configuration

---

## 🛡️ Security Considerations

### 1. CORS Protection
The local server only accepts requests from your cloud domain.

### 2. Network Security
- Keep client PC on secure network
- Use Windows Firewall
- Consider VPN for remote access

### 3. Database Security
- Change default PostgreSQL password
- Regular backups (see below)

---

## 💾 Backup & Maintenance

### Automatic Daily Backups:
Create `C:\HerculesSFMS\backup-daily.bat`:
```batch
@echo off
set BACKUP_DIR=C:\HerculesSFMS\backups
set TIMESTAMP=%date:~-4,4%%date:~-10,2%%date:~-7,2%
pg_dump -U postgres hercules_sfms > "%BACKUP_DIR%\backup_%TIMESTAMP%.sql"
echo Backup completed: backup_%TIMESTAMP%.sql
```

Schedule with Task Scheduler to run daily.

### Manual Backup:
```batch
cd C:\HerculesSFMS
pg_dump -U postgres hercules_sfms > backups\manual_backup.sql
```

### Restore from Backup:
```batch
psql -U postgres hercules_sfms < backups\backup_20250730.sql
```

---

## 🔧 Troubleshooting

### Server Won't Start
```batch
# Check if port 5000 is in use
netstat -an | findstr :5000

# Check logs
C:\HerculesSFMS\view-logs.bat
```

### Database Connection Failed
```batch
# Test PostgreSQL
psql -U postgres -c "SELECT 1"

# Check service
sc query postgresql
```

### Can't Access from Browser
1. Check server is running: http://localhost:5000
2. Check CORS_ORIGIN in .env matches your cloud domain
3. Check browser console for errors (F12)

### PLC Connection Issues
1. Ping PLC: `ping 192.168.1.10`
2. Check firewall allows port 102
3. Verify PLC settings in Admin panel

---

## 📱 Mobile Access

The system works on mobile devices:
1. Open mobile browser
2. Go to cloud URL
3. Mobile-optimized UI loads
4. Requires network access to client PC

---

## 🔄 Updates

### Update Frontend:
```bash
# On development machine
git pull
npm run build:client
# Redeploy to cloud
```

### Update Backend:
```batch
# On client PC
cd C:\HerculesSFMS
stop-server.bat
# Copy new files
start-server.bat
```

---

## 📞 Support Checklist

If issues arise, check:
- [ ] PostgreSQL service running
- [ ] Node.js installed correctly
- [ ] Server started (check desktop shortcut)
- [ ] Firewall allows port 5000
- [ ] CORS_ORIGIN matches cloud domain
- [ ] Database URL is correct in .env
- [ ] PLC network accessible

---

## 🎯 Quick Reference

### URLs:
- **Cloud UI**: https://your-domain.vercel.app
- **Local API**: http://localhost:5000
- **Database**: postgresql://localhost:5432/hercules_sfms

### Default Ports:
- **API Server**: 5000
- **PostgreSQL**: 5432
- **PLC (S7)**: 102

### Key Locations:
- **Install Dir**: C:\HerculesSFMS
- **Logs**: C:\HerculesSFMS\logs
- **Backups**: C:\HerculesSFMS\backups
- **Config**: C:\HerculesSFMS\.env

### Commands:
- **Start**: `start-server.bat`
- **Stop**: `stop-server.bat`
- **Restart**: `restart-server.bat`
- **Logs**: `view-logs.bat`

---

## ✅ Deployment Complete!

Your Hercules SFMS system is now:
- ✅ Accessible from anywhere via cloud UI
- ✅ Data stored securely on-premise
- ✅ Connected to local PLCs
- ✅ Fast and reliable

Users can now access the system at your cloud domain!