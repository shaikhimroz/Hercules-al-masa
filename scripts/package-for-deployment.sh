#!/bin/bash

# Hercules SFMS - Complete Package Builder
# Creates a deployment-ready package for on-premise installation

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║   Hercules SFMS - Package Builder v2.0     ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════╝${NC}"
echo ""

# Set variables
PACKAGE_NAME="hercules-sfms-complete"
BUILD_DIR="build-temp"
OUTPUT_DIR="deployment-package"
TIMESTAMP=$(date +%Y%m%d-%H%M%S)
FINAL_PACKAGE="${PACKAGE_NAME}-${TIMESTAMP}"

# Clean previous builds
echo -e "${YELLOW}→ Cleaning previous builds...${NC}"
rm -rf $BUILD_DIR $OUTPUT_DIR
mkdir -p $BUILD_DIR/$FINAL_PACKAGE
mkdir -p $OUTPUT_DIR

# Copy source files
echo -e "${YELLOW}→ Copying source files...${NC}"
cp -r client $BUILD_DIR/$FINAL_PACKAGE/
cp -r server $BUILD_DIR/$FINAL_PACKAGE/
cp -r shared $BUILD_DIR/$FINAL_PACKAGE/
cp -r scripts $BUILD_DIR/$FINAL_PACKAGE/
cp -r hercules-design-system $BUILD_DIR/$FINAL_PACKAGE/

# Copy configuration files
echo -e "${YELLOW}→ Copying configuration files...${NC}"
cp package.json $BUILD_DIR/$FINAL_PACKAGE/
cp package-lock.json $BUILD_DIR/$FINAL_PACKAGE/
cp tsconfig.json $BUILD_DIR/$FINAL_PACKAGE/
cp vite.config.ts $BUILD_DIR/$FINAL_PACKAGE/
cp tailwind.config.ts $BUILD_DIR/$FINAL_PACKAGE/
cp postcss.config.js $BUILD_DIR/$FINAL_PACKAGE/
cp drizzle.config.ts $BUILD_DIR/$FINAL_PACKAGE/
cp components.json $BUILD_DIR/$FINAL_PACKAGE/
cp .env.example $BUILD_DIR/$FINAL_PACKAGE/

# Copy documentation
echo -e "${YELLOW}→ Copying documentation...${NC}"
cp README.md $BUILD_DIR/$FINAL_PACKAGE/
cp INSTALLATION_GUIDE.md $BUILD_DIR/$FINAL_PACKAGE/
cp replit.md $BUILD_DIR/$FINAL_PACKAGE/ARCHITECTURE.md

# Create production files
echo -e "${YELLOW}→ Creating production configuration...${NC}"

# Create .gitignore for deployment
cat > $BUILD_DIR/$FINAL_PACKAGE/.gitignore << 'EOF'
# Dependencies
node_modules/
.pnp
.pnp.js

# Production
dist/
build/

# Environment
.env
.env.local
.env.production

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Database
*.sqlite
*.sqlite3
database-export-*/

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# Uploads
uploads/
temp/

# PM2
.pm2/
EOF

# Create PM2 ecosystem file
cat > $BUILD_DIR/$FINAL_PACKAGE/ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'hercules-sfms',
    script: './dist/index.js',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
}
EOF

# Create startup script
cat > $BUILD_DIR/$FINAL_PACKAGE/start-production.sh << 'EOF'
#!/bin/bash

# Hercules SFMS Production Startup Script

echo "Starting Hercules SFMS..."

# Check if .env exists
if [ ! -f .env ]; then
    echo "Error: .env file not found!"
    echo "Please copy .env.example to .env and configure it."
    exit 1
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install --production
fi

# Check if dist exists
if [ ! -d "dist" ]; then
    echo "Building application..."
    npm run build
fi

# Create logs directory
mkdir -p logs

# Start with PM2
if command -v pm2 &> /dev/null; then
    echo "Starting with PM2..."
    pm2 start ecosystem.config.js
    pm2 save
else
    echo "PM2 not found, starting directly..."
    NODE_ENV=production node dist/index.js
fi
EOF

chmod +x $BUILD_DIR/$FINAL_PACKAGE/start-production.sh

# Create quick install script
cat > $BUILD_DIR/$FINAL_PACKAGE/quick-install.sh << 'EOF'
#!/bin/bash

echo "Hercules SFMS - Quick Installation"
echo "=================================="

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "Error: Node.js 20.x or higher is required"
    exit 1
fi

# Install dependencies
echo "Installing dependencies..."
npm install

# Copy environment file
if [ ! -f .env ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo ""
    echo "IMPORTANT: Please edit .env file with your database credentials!"
    echo ""
fi

# Build application
echo "Building application..."
npm run build

# Run database migrations
echo ""
echo "Database setup required!"
echo "1. Create PostgreSQL database"
echo "2. Update DATABASE_URL in .env"
echo "3. Run: npm run db:push"
echo ""

echo "Installation complete!"
echo "To start the application: ./start-production.sh"
EOF

chmod +x $BUILD_DIR/$FINAL_PACKAGE/quick-install.sh

# Export database if DATABASE_URL exists
if [ ! -z "$DATABASE_URL" ]; then
    echo -e "${YELLOW}→ Exporting database...${NC}"
    cd scripts
    ./export-database.sh
    cd ..
    
    # Find the latest export
    LATEST_EXPORT=$(ls -td database-export-* 2>/dev/null | head -1)
    if [ ! -z "$LATEST_EXPORT" ]; then
        mv $LATEST_EXPORT $BUILD_DIR/$FINAL_PACKAGE/
    fi
fi

# Create deployment checklist
cat > $BUILD_DIR/$FINAL_PACKAGE/DEPLOYMENT_CHECKLIST.md << 'EOF'
# Hercules SFMS - Deployment Checklist

## Pre-Deployment
- [ ] Server meets minimum requirements (8GB RAM, 4 CPU cores)
- [ ] PostgreSQL 14+ installed and running
- [ ] Node.js 20.x installed
- [ ] Network access to PLC (port 102)
- [ ] Static IP address assigned to server

## Installation Steps
1. [ ] Extract package to installation directory
2. [ ] Run `./quick-install.sh`
3. [ ] Configure `.env` file with database credentials
4. [ ] Create PostgreSQL database
5. [ ] Run `npm run db:push` to create tables
6. [ ] Import sample data (optional): `psql $DATABASE_URL < database-export-*/02-config-data.sql`

## Configuration
7. [ ] Start application: `./start-production.sh`
8. [ ] Access web interface: `http://server-ip:5000`
9. [ ] Navigate to Admin panel
10. [ ] Configure PLC connection settings:
    - [ ] PLC IP Address
    - [ ] Port (102)
    - [ ] PLC Type
    - [ ] Rack/Slot numbers
11. [ ] Test PLC connection
12. [ ] Save settings

## Verification
13. [ ] Check Dashboard displays correctly
14. [ ] Verify Historical Reports shows PLC data
15. [ ] Confirm Live Readings updating in real-time
16. [ ] Test report generation and filtering

## Production Setup
17. [ ] Configure firewall rules
18. [ ] Setup SSL certificate (recommended)
19. [ ] Configure backup scripts
20. [ ] Setup monitoring (PM2 or similar)
21. [ ] Document server details for support

## Post-Deployment
- [ ] Train operators on system usage
- [ ] Document PLC mapping for reference
- [ ] Schedule regular backups
- [ ] Monitor system performance

## Support Contacts
- Technical Issues: Review INSTALLATION_GUIDE.md
- Database Issues: Check logs in /logs directory
- PLC Connection: Verify network and settings
EOF

# Create README for package
cat > $BUILD_DIR/$FINAL_PACKAGE/README_PACKAGE.md << EOF
# Hercules SFMS - Complete Package

Version: 2.0
Build Date: $(date)
Package: $FINAL_PACKAGE

## Contents

- **/client** - Frontend React application
- **/server** - Backend Express.js server
- **/shared** - Shared types and schemas
- **/scripts** - Utility scripts
- **/hercules-design-system** - UI components
- **/database-export-*** - Database export (if available)

## Quick Start

1. Run the quick install script:
   \`\`\`bash
   ./quick-install.sh
   \`\`\`

2. Configure your database in \`.env\`

3. Start the application:
   \`\`\`bash
   ./start-production.sh
   \`\`\`

## Documentation

- **INSTALLATION_GUIDE.md** - Detailed installation instructions
- **DEPLOYMENT_CHECKLIST.md** - Step-by-step deployment guide
- **ARCHITECTURE.md** - System architecture details

## Requirements

- Node.js 20.x or higher
- PostgreSQL 14 or higher
- 8GB RAM minimum
- Network access to PLC

## License

Proprietary - Hercules SFMS v2.0
EOF

# Create the final archive
echo -e "${YELLOW}→ Creating final package...${NC}"
cd $BUILD_DIR
tar -czf ../$OUTPUT_DIR/${FINAL_PACKAGE}.tar.gz $FINAL_PACKAGE/
cd ..

# Create checksum
echo -e "${YELLOW}→ Generating checksum...${NC}"
cd $OUTPUT_DIR
sha256sum ${FINAL_PACKAGE}.tar.gz > ${FINAL_PACKAGE}.sha256
cd ..

# Cleanup
echo -e "${YELLOW}→ Cleaning up...${NC}"
rm -rf $BUILD_DIR

# Final message
echo ""
echo -e "${GREEN}╔════════════════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║        Package created successfully!                   ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "Package location: ${BLUE}$OUTPUT_DIR/${FINAL_PACKAGE}.tar.gz${NC}"
echo -e "Checksum file: ${BLUE}$OUTPUT_DIR/${FINAL_PACKAGE}.sha256${NC}"
echo ""
echo -e "${YELLOW}File size:${NC} $(du -h $OUTPUT_DIR/${FINAL_PACKAGE}.tar.gz | cut -f1)"
echo ""
echo -e "${GREEN}Next steps:${NC}"
echo "1. Transfer the package to your production server"
echo "2. Extract: tar -xzf ${FINAL_PACKAGE}.tar.gz"
echo "3. Follow INSTALLATION_GUIDE.md for detailed setup"
echo ""