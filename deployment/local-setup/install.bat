@echo off
cls
echo ╔════════════════════════════════════════════════════════════════╗
echo ║          Hercules SFMS - Local Installation Setup              ║
echo ║                  Cloud UI + Local Database                     ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo This installer will set up:
echo   - PostgreSQL Database (local)
echo   - Express API Server (local) 
echo   - PLC Gateway Service (local)
echo   - Cloud UI connection
echo.
pause

REM Check if running as Administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: Please run this installer as Administrator!
    echo Right-click and select "Run as administrator"
    pause
    exit /b 1
)

REM Set installation directory
set INSTALL_DIR=C:\HerculesSFMS
echo Installing to: %INSTALL_DIR%
echo.

REM Create directories
echo [1/7] Creating directories...
mkdir "%INSTALL_DIR%" 2>nul
mkdir "%INSTALL_DIR%\server" 2>nul
mkdir "%INSTALL_DIR%\logs" 2>nul
mkdir "%INSTALL_DIR%\backups" 2>nul
mkdir "%INSTALL_DIR%\data" 2>nul

REM Check for Node.js
echo [2/7] Checking Node.js installation...
node --version >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js 20.x from: https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js found: 
node --version

REM Check for PostgreSQL
echo [3/7] Checking PostgreSQL installation...
psql --version >nul 2>&1
if %errorLevel% neq 0 (
    echo WARNING: PostgreSQL not found in PATH
    echo If PostgreSQL is installed, we'll try default paths...
    set PGPATH=C:\Program Files\PostgreSQL\14\bin
) else (
    echo PostgreSQL found:
    psql --version
)

REM Extract application files
echo [4/7] Extracting application files...
cd /d "%INSTALL_DIR%"
tar -xzf "%~dp0hercules-sfms-local.tar.gz" 2>nul
if %errorLevel% neq 0 (
    echo ERROR: Failed to extract application files!
    echo Make sure hercules-sfms-local.tar.gz is in the same folder as this installer.
    pause
    exit /b 1
)

REM Install dependencies
echo [5/7] Installing dependencies...
cd /d "%INSTALL_DIR%"
call npm install --production
if %errorLevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

REM Configure database
echo [6/7] Setting up database...
echo.
echo Enter PostgreSQL details (press Enter for defaults):
set /p PGUSER=PostgreSQL user [postgres]: 
if "%PGUSER%"=="" set PGUSER=postgres
set /p PGPASS=PostgreSQL password: 
set /p DBNAME=Database name [hercules_sfms]: 
if "%DBNAME%"=="" set DBNAME=hercules_sfms

REM Create .env file
echo [7/7] Creating configuration...
(
echo # Hercules SFMS Local Configuration
echo NODE_ENV=production
echo PORT=5000
echo.
echo # Database
echo DATABASE_URL=postgresql://%PGUSER%:%PGPASS%@localhost:5432/%DBNAME%
echo.
echo # CORS - Update with your cloud domain
echo CORS_ORIGIN=https://hercules.yourdomain.com
echo.
echo # PLC Gateway
echo GATEWAY_SECRET_KEY=change-this-secret-key-%RANDOM%%RANDOM%
echo.
echo # Local paths
echo LOG_PATH=%INSTALL_DIR%\logs
echo BACKUP_PATH=%INSTALL_DIR%\backups
) > "%INSTALL_DIR%\.env"

REM Create database
echo.
echo Creating database...
"%PGPATH%\psql" -U %PGUSER% -c "CREATE DATABASE %DBNAME%;" 2>nul
if %errorLevel% equ 0 (
    echo Database created successfully!
) else (
    echo Database might already exist, continuing...
)

REM Push database schema
echo Initializing database schema...
cd /d "%INSTALL_DIR%"
set DATABASE_URL=postgresql://%PGUSER%:%PGPASS%@localhost:5432/%DBNAME%
call npm run db:push
if %errorLevel% neq 0 (
    echo WARNING: Database schema initialization failed.
    echo You may need to run 'npm run db:push' manually later.
)

REM Install PM2
echo.
echo Installing process manager...
call npm install -g pm2 pm2-windows-startup
if %errorLevel% neq 0 (
    echo WARNING: PM2 installation failed. 
    echo You'll need to start the server manually.
)

REM Create PM2 ecosystem file
(
echo module.exports = {
echo   apps: [{
echo     name: 'hercules-api',
echo     script: './dist/index.js',
echo     cwd: '%INSTALL_DIR%',
echo     env: {
echo       NODE_ENV: 'production'
echo     },
echo     error_file: './logs/error.log',
echo     out_file: './logs/output.log',
echo     merge_logs: true,
echo     time: true,
echo     restart_delay: 5000,
echo     autorestart: true
echo   }]
echo };
) > "%INSTALL_DIR%\ecosystem.config.js"

REM Create startup scripts
echo Creating startup scripts...
(
echo @echo off
echo cd /d "%INSTALL_DIR%"
echo pm2 start ecosystem.config.js
echo pm2 save
) > "%INSTALL_DIR%\start-server.bat"

(
echo @echo off
echo pm2 stop hercules-api
) > "%INSTALL_DIR%\stop-server.bat"

(
echo @echo off
echo cd /d "%INSTALL_DIR%"
echo pm2 restart hercules-api
) > "%INSTALL_DIR%\restart-server.bat"

(
echo @echo off
echo pm2 logs hercules-api
) > "%INSTALL_DIR%\view-logs.bat"

REM Create desktop shortcuts
echo Creating desktop shortcuts...
powershell -Command "$WshShell = New-Object -comObject WScript.Shell; $Shortcut = $WshShell.CreateShortcut('%USERPROFILE%\Desktop\Hercules SFMS - Start.lnk'); $Shortcut.TargetPath = '%INSTALL_DIR%\start-server.bat'; $Shortcut.IconLocation = '%INSTALL_DIR%\hercules.ico'; $Shortcut.Save()"
powershell -Command "$WshShell = New-Object -comObject WScript.Shell; $Shortcut = $WshShell.CreateShortcut('%USERPROFILE%\Desktop\Hercules SFMS - Logs.lnk'); $Shortcut.TargetPath = '%INSTALL_DIR%\view-logs.bat'; $Shortcut.Save()"

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                  Installation Complete!                        ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.
echo IMPORTANT NEXT STEPS:
echo.
echo 1. Update CORS_ORIGIN in %INSTALL_DIR%\.env
echo    Change: https://hercules.yourdomain.com
echo    To your actual cloud domain
echo.
echo 2. Start the server:
echo    - Use desktop shortcut "Hercules SFMS - Start"
echo    - Or run: %INSTALL_DIR%\start-server.bat
echo.
echo 3. Configure PLC connection:
echo    - Open browser to http://localhost:5000
echo    - Go to Admin -^> PLC Configuration
echo    - Enter your PLC IP address
echo.
echo 4. Access from cloud:
echo    - Deploy frontend to your domain
echo    - Users access: https://hercules.yourdomain.com
echo    - API calls will go to localhost:5000
echo.
echo Installation directory: %INSTALL_DIR%
echo.
pause