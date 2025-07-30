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
