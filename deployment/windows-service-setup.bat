@echo off
REM Hercules SFMS Windows Service Setup
REM Run as Administrator

echo Installing PM2 and PM2-Windows-Service...
npm install -g pm2
npm install -g pm2-windows-service

echo Setting up PM2 ecosystem...
cd /d "C:\hercules-sfms"

REM Create PM2 ecosystem file
echo module.exports = { > ecosystem.config.js
echo   apps: [{ >> ecosystem.config.js
echo     name: 'hercules-sfms', >> ecosystem.config.js
echo     script: 'npm', >> ecosystem.config.js
echo     args: 'start', >> ecosystem.config.js
echo     cwd: 'C:\\hercules-sfms', >> ecosystem.config.js
echo     env: { >> ecosystem.config.js
echo       NODE_ENV: 'production', >> ecosystem.config.js
echo       DATABASE_URL: process.env.DATABASE_URL, >> ecosystem.config.js
echo       PORT: 5000 >> ecosystem.config.js
echo     }, >> ecosystem.config.js
echo     error_file: 'logs/error.log', >> ecosystem.config.js
echo     out_file: 'logs/output.log', >> ecosystem.config.js
echo     merge_logs: true, >> ecosystem.config.js
echo     time: true >> ecosystem.config.js
echo   }] >> ecosystem.config.js
echo }; >> ecosystem.config.js

echo Starting application with PM2...
pm2 start ecosystem.config.js
pm2 save

echo Installing PM2 as Windows Service...
pm2-service-install -n "HerculesSFMS"

echo Service installed successfully!
echo Access the application at: http://localhost:5000
pause