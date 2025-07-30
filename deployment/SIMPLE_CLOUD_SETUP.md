# Hercules SFMS - Simple Cloud Setup Guide

## How It Works

```
[Your Web App]              [Client PC]              [PLC]
hercules.com    <------>    Browser + Gateway  <-->  192.168.1.10
(Cloud Server)   Internet   (Same PC)           LAN  (Factory)
```

## What You Need

### 1. **Cloud Hosting** (Choose one)
- Vercel (Free) - Best for React apps
- Heroku ($7/month) - Easy setup
- DigitalOcean ($6/month) - Full control
- Your own server with domain

### 2. **Gateway Program** (Runs on Client PC)
A small program that bridges your cloud app to the local PLC:
- Runs in background on client PC
- Connects to your cloud server
- Talks to PLC on local network

## Step-by-Step Setup

### Step 1: Deploy to Cloud
```bash
# Example with Heroku
heroku create hercules-sfms
heroku addons:create heroku-postgresql
git push heroku main
```

Your app is now at: `https://hercules-sfms.herokuapp.com`

### Step 2: Install Gateway on Client PC
```batch
# Download gateway package
# Extract to C:\hercules-gateway\
# Edit config.json:
{
  "cloudUrl": "https://hercules-sfms.herokuapp.com",
  "plcIp": "192.168.1.10",
  "secretKey": "your-secret-key"
}

# Run gateway
gateway.exe
```

### Step 3: Access from Browser
1. Open Chrome/Firefox on client PC
2. Go to `https://hercules-sfms.herokuapp.com`
3. Login and use the system
4. Gateway handles PLC communication automatically

## That's It!

The gateway runs silently in the background, bridging your cloud app to the local PLC. Users just open the website - no complex setup needed.

## Security
- Gateway uses encrypted connection
- Secret key prevents unauthorized access
- PLC remains on isolated network

## Support
- Gateway shows status in system tray
- Check logs at `C:\hercules-gateway\logs\`
- Test connection in Admin panel