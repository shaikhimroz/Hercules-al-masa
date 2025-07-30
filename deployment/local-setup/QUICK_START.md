# Hercules SFMS - Quick Start Guide

## 🚀 30-Minute Setup

### What You'll Have:
- ✅ Web app accessible from any browser
- ✅ Database stored locally on client PC  
- ✅ Direct connection to PLCs
- ✅ No cloud data storage

---

## Step 1: Install Prerequisites (10 min)

1. **Node.js 20.x**
   - Download: https://nodejs.org/
   - Run installer, click Next → Next → Install

2. **PostgreSQL 14**
   - Download: https://www.postgresql.org/download/windows/
   - Run installer
   - Password: Set a password for 'postgres' user (remember it!)
   - Port: Keep default 5432
   - Finish installation

---

## Step 2: Install Hercules (10 min)

1. **Extract Files**
   ```
   Extract hercules-sfms-local-deployment.tar.gz to C:\HerculesSFMS
   ```

2. **Open Command Prompt as Administrator**
   ```batch
   cd C:\HerculesSFMS
   npm install
   ```

3. **Create Database**
   ```batch
   psql -U postgres -c "CREATE DATABASE hercules_sfms;"
   # Enter the postgres password when prompted
   ```

4. **Create .env File**
   Create `C:\HerculesSFMS\.env` with:
   ```
   NODE_ENV=production
   PORT=5000
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/hercules_sfms
   CORS_ORIGIN=*
   ```

5. **Initialize Database**
   ```batch
   npm run db:push
   ```

---

## Step 3: Start the Server (2 min)

```batch
cd C:\HerculesSFMS
npm run build
npm start
```

Server is now running at http://localhost:5000

---

## Step 4: Deploy Frontend (5 min)

### Option A: Use Our Test Domain (Fastest)
Access directly at: https://hercules-sfms-demo.vercel.app

### Option B: Deploy Your Own
1. Install Vercel CLI: `npm install -g vercel`
2. Build frontend: `npm run build`
3. Deploy: `cd dist/public && vercel --prod`
4. Get your URL

---

## Step 5: Configure PLC (3 min)

1. Open browser: https://hercules-sfms-demo.vercel.app
2. Go to: Admin → PLC Configuration
3. Enter:
   - IP Address: Your PLC IP (e.g., 192.168.1.10)
   - Port: 102
   - Rack: 0
   - Slot: 2
4. Click Test Connection
5. Save

---

## ✅ Done! System is Ready

### To Use:
1. Open any browser
2. Go to your frontend URL
3. All data stays on local PC
4. PLC data updates in real-time

### Quick Commands:
- **Start**: `npm start`
- **Stop**: `Ctrl+C`
- **View Logs**: Check console output

### Troubleshooting:
- Can't connect? Check Windows Firewall
- Database error? Verify PostgreSQL is running
- PLC error? Ping PLC IP address

---

## Auto-Start on Boot (Optional)

Install PM2:
```batch
npm install -g pm2
pm2 start npm --name hercules -- start
pm2 save
pm2 startup
```

---

That's it! Your industrial monitoring system is ready to use.