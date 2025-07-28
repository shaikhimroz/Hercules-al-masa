# Fakieh Water Monitoring System - Frontend

This is the complete frontend application for the Fakieh Water Monitoring System, extracted as a standalone package for independent development.

## Overview

A modern React-based water treatment facility monitoring dashboard with:
- Real-time facility monitoring and analytics
- Comprehensive data tables with filtering capabilities
- Tabbed interface for different production lines
- Dark/Light theme support
- Responsive cyberpunk-themed UI

## Technology Stack

- **React 18** with TypeScript
- **Vite** for build tooling and development server
- **Tailwind CSS** for styling with custom cyberpunk theme
- **shadcn/ui** components with Radix UI primitives
- **TanStack Query** for server state management
- **Chart.js** and **Recharts** for data visualization
- **Wouter** for client-side routing
- **React Hook Form** with Zod validation

## Project Structure

```
├── client/                 # Main React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   │   ├── ui/        # shadcn/ui components
│   │   │   └── water-system/ # Water system specific components
│   │   ├── pages/         # Application pages
│   │   │   └── water-system/ # Water monitoring pages
│   │   ├── lib/           # Utility functions and configurations
│   │   └── index.css      # Global styles and theme
│   └── index.html         # HTML template
├── shared/                # Shared types and schemas
├── attached_assets/       # Static assets and images
└── Configuration files    # Vite, Tailwind, TypeScript, etc.
```

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

## Backend Integration

The frontend is configured to proxy API requests to `http://localhost:5000` by default. You can modify this in `vite.config.ts`:

```typescript
server: {
  proxy: {
    '/api': {
      target: 'http://your-backend-url:port',
      changeOrigin: true,
    },
  },
}
```

## API Endpoints Expected

The frontend expects the following API endpoints from your backend:

### Facilities
- `GET /api/facilities` - Get all facilities
- `GET /api/facilities/:id` - Get specific facility
- `POST /api/facilities` - Create new facility
- `PUT /api/facilities/:id` - Update facility

### Storage
- `GET /api/storage` - Get storage data
- `POST /api/storage` - Create storage entry

### RFID
- `GET /api/rfid` - Get RFID data
- `POST /api/rfid` - Create RFID entry

### Weighbridge
- `GET /api/weighbridge` - Get weighbridge data
- `POST /api/weighbridge` - Create weighbridge entry

### Orders
- `GET /api/orders` - Get orders data (all production lines)
- `POST /api/orders` - Create new order

### Reports
- `GET /api/reports/daily` - Get daily reports
- `GET /api/reports/weekly` - Get weekly reports
- `GET /api/reports/monthly` - Get monthly reports
- `GET /api/reports/detailed` - Get detailed reports

## Key Features

### Pages Available
1. **Dashboard** - Main facility overview with KPIs and metrics
2. **Storage** - Inventory management with filtering
3. **RFID** - RFID tracking and monitoring
4. **Weighbridge** - Weight measurements and records
5. **Orders** - Production line orders with 8 tabbed interfaces:
   - INTAKE LINE 1, 2, Mineral Intake (9 columns each)
   - Outloading 1, 2, 3 (11 columns each)
   - Bulk Line (10 columns)
   - PT Line (13 columns)
6. **PLC Reports** - Automated reporting system
7. **Engineering** - System configuration
8. **Admin** - Administrative functions

### Styling System
- Custom CSS variables for theming in `client/src/index.css`
- Tailwind utility classes with cyberpunk color scheme
- Dark/light mode support via theme context
- Responsive design with mobile-first approach

### State Management
- TanStack Query for server state and API calls
- React hooks for local component state
- Form state managed by React Hook Form

## Development Notes

- All components use TypeScript for type safety
- Shared schemas are defined in `/shared/schema.ts`
- Mock data is included for development and testing
- Responsive design implemented with Tailwind breakpoints
- Accessibility features included via Radix UI components

## Environment Variables

Create a `.env` file in the root directory for any environment-specific configurations:

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_TITLE=Fakieh Water Monitoring
```

## Customization

### Theme Customization
Edit `client/src/index.css` to modify:
- Color schemes and CSS variables
- Dark/light mode variants
- Custom component styles

### Component Customization
- UI components in `client/src/components/ui/`
- Water system components in `client/src/components/water-system/`
- Page components in `client/src/pages/water-system/`

## Production Build

The build process creates optimized static files in the `dist/` directory:
```bash
npm run build
```

These files can be served by any static file server or integrated with your backend framework.

## Support

This frontend package includes all necessary dependencies and configurations for standalone development. Ensure your backend provides the expected API endpoints for full functionality.