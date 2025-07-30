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
