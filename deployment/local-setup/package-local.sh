#!/bin/bash
# Hercules SFMS - Local Deployment Package Builder

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║      Hercules SFMS - Local Deployment Package Builder          ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

TIMESTAMP=$(date +%Y%m%d-%H%M%S)
BUILD_DIR="deployment/local-setup/build"
PACKAGE_NAME="hercules-sfms-local"

# Clean previous builds
echo "→ Cleaning previous builds..."
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR/$PACKAGE_NAME"

# Copy server files
echo "→ Copying server files..."
cp -r server "$BUILD_DIR/$PACKAGE_NAME/"
cp -r shared "$BUILD_DIR/$PACKAGE_NAME/"
cp -r scripts "$BUILD_DIR/$PACKAGE_NAME/"

# Copy configuration files
echo "→ Copying configuration files..."
cp package.json "$BUILD_DIR/$PACKAGE_NAME/"
cp package-lock.json "$BUILD_DIR/$PACKAGE_NAME/"
cp tsconfig.json "$BUILD_DIR/$PACKAGE_NAME/"
cp drizzle.config.ts "$BUILD_DIR/$PACKAGE_NAME/"

# Build the server
echo "→ Building server..."
cd "$BUILD_DIR/$PACKAGE_NAME"
npm install
npm run build:server
cd -

# Remove source files after build
echo "→ Cleaning up source files..."
rm -rf "$BUILD_DIR/$PACKAGE_NAME/server"
rm -rf "$BUILD_DIR/$PACKAGE_NAME/shared" 
find "$BUILD_DIR/$PACKAGE_NAME" -name "*.ts" -type f -delete

# Create deployment files
echo "→ Creating deployment files..."

# Create run script
cat > "$BUILD_DIR/$PACKAGE_NAME/run-server.js" << 'EOF'
// Hercules SFMS Local Server Runner
require('dotenv').config();
const path = require('path');

// Set environment
process.env.NODE_ENV = process.env.NODE_ENV || 'production';

// Start server
require('./dist/index.js');
EOF

# Create package.json for production
cat > "$BUILD_DIR/$PACKAGE_NAME/package.json" << 'EOF'
{
  "name": "hercules-sfms-local",
  "version": "2.0.0",
  "description": "Hercules SFMS Local Server",
  "main": "run-server.js",
  "scripts": {
    "start": "node run-server.js",
    "db:push": "drizzle-kit push",
    "db:studio": "drizzle-kit studio"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "drizzle-orm": "^0.30.0",
    "@neondatabase/serverless": "^0.9.0",
    "ws": "^8.16.0"
  }
}
EOF

# Copy deployment docs
cp deployment/local-setup/*.bat "$BUILD_DIR/$PACKAGE_NAME/" 2>/dev/null
cp deployment/local-setup/*.md "$BUILD_DIR/$PACKAGE_NAME/" 2>/dev/null

# Create archive
echo "→ Creating deployment package..."
cd "$BUILD_DIR"
tar -czf "$PACKAGE_NAME.tar.gz" "$PACKAGE_NAME"
cd -

# Move to output directory
mv "$BUILD_DIR/$PACKAGE_NAME.tar.gz" "deployment/local-setup/"

# Create checksum
cd "deployment/local-setup"
sha256sum "$PACKAGE_NAME.tar.gz" > "$PACKAGE_NAME.sha256"
cd -

# Clean up
rm -rf "$BUILD_DIR"

echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║              Local Package Created Successfully!               ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""
echo "Package: deployment/local-setup/$PACKAGE_NAME.tar.gz"
echo "Size: $(du -h deployment/local-setup/$PACKAGE_NAME.tar.gz | cut -f1)"
echo ""
echo "This package contains:"
echo "  - Express API server (compiled)"
echo "  - Database schema"
echo "  - Windows installer"
echo "  - Documentation"
echo ""
echo "To deploy:"
echo "1. Copy hercules-sfms-local.tar.gz and install.bat to client PC"
echo "2. Run install.bat as Administrator"
echo "3. Deploy frontend to cloud CDN"