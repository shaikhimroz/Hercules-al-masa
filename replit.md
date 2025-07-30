# Hercules - Smart Factory Management System (SFMS)

## Overview

This is the Hercules SFMS industrial monitoring system focused on three core components: Dashboard, Historical Reports, and Admin. The system features direct PLC integration using DB numbers and offsets for Historical Reports, with all water system references completely removed from the application. Built with React, Express, PostgreSQL, and featuring a sophisticated UI with real-time data visualization.

## System Architecture

### Technology Stack
- **Frontend**: React with TypeScript, Vite build system
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **UI Framework**: shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with custom cyberpunk theme
- **Charts**: Chart.js for data visualization
- **State Management**: TanStack Query for server state
- **Routing**: Wouter for client-side routing

### Architecture Pattern
The application follows a monorepo structure with clear separation of concerns:
- **Client-side SPA**: React application with component-based architecture
- **RESTful API**: Express server providing facility, metrics, and alerts endpoints
- **Shared Schema**: Common TypeScript types and Drizzle schema definitions
- **Database Layer**: PostgreSQL with Drizzle ORM for type-safe database operations

## Key Components

### Hercules SFMS Core Modules
- **Dashboard**: Production intelligence with real-time monitoring and customizable charts
- **Historical Reports**: PLC data integration with DB numbers and offsets for industrial data collection
- **Admin Panel**: System administration, configuration, and user management

### Frontend Architecture
- **Component Structure**: Modular React components with UI components library
- **Styling System**: Tailwind CSS with custom CSS variables for theming
- **Data Visualization**: Chart.js integration for real-time production metrics
- **Responsive Design**: Mobile-first approach with custom breakpoints
- **State Management**: TanStack Query for server state, local state with React hooks

### Backend Architecture
- **API Layer**: Express.js with TypeScript providing RESTful endpoints
- **Database Integration**: Drizzle ORM with PostgreSQL for data persistence
- **Error Handling**: Centralized error handling middleware
- **Logging**: Custom request/response logging system
- **Development Tools**: Hot reloading with Vite integration

### Database Schema
```typescript
// Facilities: Core facility information with location and status
facilities: {
  id, name, location, status, dailyProduction, efficiency, 
  latitude, longitude, lastUpdated
}

// Metrics: Time-series data for facility measurements
metrics: {
  id, facilityId, metricType, value, unit, timestamp
}

// Alerts: Facility alert and notification system
alerts: {
  id, facilityId, severity, message, isActive, createdAt
}
```

## Data Flow

### Client-Server Communication
1. **Frontend** makes HTTP requests to `/api/*` endpoints
2. **Express server** processes requests and validates data using Zod schemas
3. **Database operations** performed through Drizzle ORM
4. **Response data** flows back through the same path with error handling

### Real-time Updates
- TanStack Query handles data fetching and caching
- Periodic refetching for real-time dashboard updates
- Optimistic updates for better user experience

### State Management
- **Server state**: Managed by TanStack Query (facilities, metrics, alerts)

## Recent Changes

### Hercules SFMS System Rebranding and Water Reference Removal (July 30, 2025)
- ✓ Restructured application to focus on 3 core components: Dashboard, Historical Reports, Admin
- ✓ Completely removed all water system references from application
- ✓ Updated system name to "Hercules SFMS" for generic industrial use
- ✓ Enhanced Historical Reports with direct PLC integration using DB numbers and offsets
- ✓ Updated localStorage keys to 'hercules-sfms-dashboard-charts' for consistent branding
- ✓ Renamed WaterQualityCharts to ProductionCharts component
- ✓ Updated README.md and replit.md documentation to reflect Hercules SFMS branding
- ✓ Removed secondary modules (Material, Storage, Production, Engineering, etc.)
- ✓ Renamed folder structure to 'hercules-sfms' for generic use across industries
- ✓ Updated all import paths to use new hercules-sfms folder structure
- ✓ Maintained cyberpunk-themed UI with industrial monitoring aesthetics
- **Client state**: React hooks for UI state and component interactions
- **Form state**: React Hook Form with Zod validation

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver for Neon
- **drizzle-orm**: Type-safe database ORM
- **@tanstack/react-query**: Server state management
- **chart.js**: Data visualization and charting
- **@radix-ui/***: Accessible UI component primitives
- **wouter**: Lightweight client-side routing

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the stack
- **Tailwind CSS**: Utility-first CSS framework
- **ESBuild**: Fast bundling for production builds

### UI Enhancement
- **class-variance-authority**: Type-safe CSS class variants
- **clsx**: Conditional className utility
- **date-fns**: Date manipulation and formatting

## Deployment Strategy

### Environment Configuration
- **Development**: Local development with Vite dev server
- **Production**: Built with Vite and served by Express
- **Database**: Requires `DATABASE_URL` environment variable

### Build Process
1. **Frontend build**: Vite bundles React app to `dist/public`
2. **Backend build**: ESBuild bundles server to `dist/index.js`
3. **Database migrations**: Drizzle Kit handles schema changes

### Deployment Platform
- **Replit**: Configured for autoscale deployment
- **Port configuration**: Internal port 5000, external port 80
- **Environment**: Node.js 20 with PostgreSQL 16

### Production Considerations
- Static file serving through Express in production
- Environment-based configuration switching
- Database connection pooling through connection string

## Changelog
- June 25, 2025: Initial setup with basic water treatment facility dashboard
- June 25, 2025: Enhanced to advanced futuristic 3D cyberpunk dashboard with:
  - Compact horizontal facility cards with status indicators and progress bars
  - Holographic interactive map with animated 3D markers
  - Advanced 3D gauges using Canvas API for visual effects
  - Real-time data streams with sparkline charts
  - Matrix rain background effects and cyber grid patterns
  - Comprehensive analytics panels with radar charts and heatmaps
  - Dense grid layout optimized for no-scroll viewing
- June 25, 2025: Completed comprehensive multi-page dashboard system with:
  - Main Dashboard: All 10 facilities overview with aggregate KPIs, interactive map, quick filters
  - Facility Overview: Plant layout with interactive hotspots, KPIs, shift summary, environmental impact
  - Process Flow: Animated PFD with live tags, pump statuses, process bottlenecks
  - Water Quality: Lab vs inline comparison, regulatory compliance, auto-generated reports
  - Energy Monitoring: kWh/m³ analysis, power breakdown, generator status, cost optimization
  - Maintenance: Active alarms by severity, MTBF analysis, planned vs unplanned maintenance
  - Chemical Dosing: Real-time dosing rates, tank levels, forecast vs actual usage, refill alerts
  - Full navigation system between all pages with cyberpunk-themed UI consistency
- June 25, 2025: Updated facility locations to Saudi Arabian cities and regions:
  - Changed application name to "Hercules - Water Monitoring System"
  - Localized all 10 facilities to authentic Saudi Arabian locations (Riyadh, Jeddah, Dammam, Medina, Mecca, Tabuk, Al-Khobar, Abha, Jubail, Ha'il)
  - Updated coordinates and facility names to reflect regional context
- June 25, 2025: Enhanced network map visualization and readability:
  - Established Riyadh as central hub with hub-and-spoke network topology connecting to all 9 other Saudi cities
  - Fixed overlapping city name issues by adjusting coordinates for better geographic distribution
  - Improved text readability with larger fonts, clean shadows, and enhanced contrast
  - Resized layout to maximize network map area while compacting data streams section
  - Added bidirectional data flow animations and enhanced network monitoring background elements
- June 26, 2025: Fixed network packet animation system:
  - Packets now properly originate from Riyadh hub and flow to all 9 cities (not just 3)
  - Dynamic color coding: Green (quality), Blue (flow), Orange (pressure), Red (alerts), Purple (energy)
  - Smart status-based coloring: Warning facilities send orange packets, offline send red packets
  - Added reverse data flow with status report packets from cities back to Riyadh
  - 27 outbound + 9 inbound packets creating realistic network monitoring visualization
  - Implemented intelligent packet routing: green packets only to green nodes, orange to orange, red to red
  - Reduced packet frequency from 3-4s to 6-8s timing for more realistic industrial monitoring pace
  - Single targeted packet per facility instead of multiple random packets
- June 26, 2025: Enhanced KPI metrics cards with intelligent visualizations:
  - Transformed static KPI cards into genius visualized dashboard components
  - Added Canvas-based mini charts: sparklines, progress rings, gauges, bar charts, donuts, trend indicators
  - Maintained exact same size and alignment (h-16 grid-cols-6) while adding meaningful visual data
  - Each chart type optimized for specific metric: production trends, efficiency progress, energy gauges, facility status bars, alert donuts, quality trends
  - Custom color-coded visualizations matching cyberpunk theme with authentic water treatment data patterns
  - Implemented dual display system: clear numerical values (left) + clean accurate graphs (right)
  - Enhanced chart readability with indicator dots, needle pointers, and trend lines without text overlays
  - Professional horizontal layout maximizing both numerical readability and visual context
- June 26, 2025: Integrated authentic Hercules PNG logo to dashboard header:
  - Added precise PNG logo image as provided by client
  - Clean header layout with logo, subtitle, and timestamp
  - Professional brand integration maintaining cyberpunk aesthetic
  - Proper image handling with object-contain for quality preservation
- June 26, 2025: Completed comprehensive redesign of all dashboard pages with innovative 3D futuristic aesthetics:
  - Redesigned FacilityOverview with interactive SVG plant layout and live component details
  - Created WaterQuality with 3D parameter grid, holographic compliance dashboard, and treatment efficiency visualization
  - Built ProcessFlow with animated SVG equipment visualization, real-time flow simulation, and interactive equipment details
  - Enhanced Maintenance with severity-based alarm system, MTBF analytics, and expandable alert cards
  - Upgraded ChemicalDosing with 3D tank level visualization, usage forecasting, and dosing pump controls
  - Added comprehensive 3D animation system with 20+ custom keyframes for particle effects and transitions
  - Implemented holographic effects, scanning lines, particle systems, and enhanced cyberpunk styling
- June 26, 2025: Redesigned Energy Monitoring with comprehensive analytics and extensive gauge systems:
  - Added detailed electrical parameters monitoring (voltage, current, frequency, THD, power factor)
  - Implemented 3D power distribution hub with radial consumer nodes and connection animations
  - Created dual gauge system: circular gauges for efficiency metrics and linear progress bars
  - Added comprehensive cost analysis, renewable energy tracking, and CO2 emissions monitoring
  - Integrated power quality trends with historical data visualization and forecasting predictions
  - Enhanced with 50+ floating energy particles, advanced grid patterns, and electrical circuit aesthetics
  - Maintained clean dense layout with all information visible without scrolling

- July 22, 2025: Implemented comprehensive Hercules Widget Dashboard with collapsible sidebar navigation:
  - Created collapsible sidebar with Hercules branding and navigation to all system modules
  - Redesigned widget dashboard with authentic Hercules logo and v2.0 branding
  - Enhanced chart widgets with 3D glowing hover effects and advanced CSS animations
  - Added comprehensive search and filtering capabilities for widget management
  - Implemented layout toggle between grid and masonry views for flexible widget arrangement
  - Fixed SelectItem value prop errors and added proper accessibility descriptions
  - Enhanced 3D hover effects with perspective transforms, glow animations, and holographic shimmer
  - Integrated matrix rain background effects and cyber grid patterns for immersive experience
  - Updated main application layout to include persistent sidebar navigation across all modules
  - Refined sidebar to contain only Main Dashboard and Hercules Widgets, keeping facility-specific tabs in their original locations
  - Removed Hercules heading from top bar for cleaner professional appearance
  - Reduced hover glow effects to subtle, professional levels with clean visual feedback
  - Maintained existing navigation structure for facility-specific pages (Overview, Process Flow, Water Quality, etc.)

- July 24, 2025: Enhanced Interactive Dashboard Editor with water management system theme and 3D design:
  - Applied complete water management system cyberpunk theme with cyan color scheme and futuristic aesthetics
  - Implemented comprehensive 3D design effects including perspective transforms, glow animations, and hover effects
  - Added enhanced chart visualizations with SVG gradients, filters, and glowing effects for all chart types (line, bar, pie, area, scatter)
  - Increased default chart widget dimensions from 4x3 to 6x4 grid units for better visibility
  - Enhanced toolbar with water management branding, scanning line animations, and floating particle effects
  - Integrated matrix grid background patterns and animated cyberpunk elements throughout interface
  - Added 3D chart containers with glass effect borders, shadow depth, and smooth hover transitions
  - Implemented professional color picker integration with react-color for custom chart styling
  - Enhanced widget configuration dialog with gradient backgrounds and improved typography
  - Added CSS animations for scanning lines, pulse effects, floating elements, and matrix rain patterns
  - Created responsive grid layout with improved spacing and GPU-accelerated transforms
  - Enhanced empty state with animated rings and professional call-to-action styling

- July 24, 2025: Completed Fakieh Water Management System with enhanced dashboard customizer integration:
  - Changed system branding from "Water Management System" to "Fakieh" across all navigation and interfaces
  - Fixed DOM nesting warnings in sidebar navigation components for cleaner console output
  - Redesigned KPI cards to match user reference images with horizontal layout and mini chart visualizations
  - Implemented Canvas-based mini charts: line trends, circular progress indicators, bar charts, and gauge displays
  - Added professional scanning line animations and enhanced hover effects with scale transforms
  - Enhanced all 8 water system pages with consistent styling and appropriate chart type assignments
  - Improved chart animations with stronger glow effects, smooth transitions, and delay-based loading
  - Created seamless dashboard customizer integration with toggle between edit and view modes
  - Added CustomizableDashboard page with full InteractiveDashboardEditor integration
  - Enhanced visual effects with floating particles, matrix grid patterns, and pulse animations
  - Implemented dashboard layout save/load functionality with localStorage persistence
  - Added Dashboard Builder navigation item to sidebar for easy access to customization tools



- July 25, 2025: Created comprehensive Engineering Configuration page with PLC integration capabilities:
  - Built production line management system with DB number configuration
  - Implemented field configuration with offset, data type (int/float/str), and access controls (read/write/both)
  - Added automatic PLC address generation following Siemens S7 format (DB{number}.{prefix}{offset})
  - Integrated read/write simulation with realistic PLC behavior and loading states
  - Created comprehensive S7 protocol integration framework for production deployment
  - Added production-ready S7PLCClient class with connection management and error handling
  - Built API endpoints for PLC communication with proper validation and error handling
  - Enhanced S7 integration documentation with detailed production deployment guide
  - Included support for multiple PLC libraries (node-snap7, nodes7, ethernet-ip)
  - Designed with proper industrial network security and monitoring considerations

- July 26, 2025: Simplified application architecture to focus exclusively on Fakieh water management system:
  - Removed Main Dashboard, Hercules Widgets, and Dashboard Editor from sidebar navigation
  - Updated routing to redirect all root traffic to Fakieh water system (/water-system/dashboard)
  - Maintained legacy facility routes for existing functionality but removed main dashboard access
  - Streamlined navigation to show only Fakieh system with comprehensive water management modules
  - Application now launches directly into Fakieh water monitoring interface
  - Kept existing facility-specific pages (Overview, Process Flow, Water Quality, etc.) for advanced features

- July 26, 2025: Added comprehensive Admin Panel with system administration features:
  - Created Admin page with logo upload functionality supporting image file selection and preview
  - Implemented SMTP Profiles management with add, edit, delete operations for email configuration
  - Added Email Report Scheduler with daily report automation and customizable content options
  - Integrated test email functionality for SMTP profile validation
  - Built comprehensive form handling for profile creation with host, port, username, password, sender fields
  - Added report content customization (KPIs, Charts, Data Table) with checkbox selection
  - Enhanced with modern light/dark theme support and professional UI styling
  - Included time picker for 24-hour format email scheduling and recipient management

- July 28, 2025: Cleaned up URL structure for production deployment to www.herculesv2.com:
  - Removed "/water-system" prefix from all application routes for clean URLs
  - Updated main application routes to load directly from root domain (/, /dashboard, /material, etc.)
  - Added legacy route redirects to maintain backward compatibility with old "/water-system" URLs
  - Updated sidebar navigation to use clean URLs without path prefixes
  - Application now loads directly at https://www.herculesv2.com/dashboard instead of /water-system/dashboard
  - Maintained existing facility routes (/facility/:id) for legacy Hercules functionality

- July 28, 2025: Restructured navigation architecture with separate specialized pages:
  - **Storage Page**: Moved Bin Configuration from Material tab to dedicated Storage sidebar page
    - Created comprehensive Storage Management with bin materials configuration
    - Added storage-specific KPIs: Total Bins (108), Occupied (78), Available (30), Zones (4), Capacity (85%), Efficiency (92%)
    - Implemented full bin materials filtering system (Bin Name, Material Name, Material Code, HR Active, Lock Active)
    - Complete bin materials configuration table with TRUE/FALSE status indicators for HR Active and Lock Active
  - **Production Page**: Moved Production Orders from Material tab to dedicated Production sidebar page  
    - Created industrial-grade Production Line Control Center
    - Added production-specific KPIs: Active Lines (3), Orders Queue (8), Total Output (2.4K kg/hour), Efficiency (94%), Completed (12), Utilization (87%)
    - Implemented comprehensive order management with Play/Pause/Stop controls for each production line
    - Advanced filtering system: Line Filter, Status Filter, Product Type, Priority, Search Orders
    - Real-time progress tracking, priority management (Urgent, High, Normal), and queue management
    - Smart production logic: one active order per line, status-based routing, industrial control buttons
  - **Material Page**: Simplified to focus exclusively on Material Inventory management
    - Removed tabbed interface, now single-purpose material management page
    - Maintained complete material CRUD operations with advanced filtering and search
    - Clean, professional interface dedicated entirely to inventory control and material specifications

- July 28, 2025: Completed comprehensive RFID Asset Tracking System for FSmart Factory Management:
  - **RFID Page**: Created world-class industrial RFID asset tracking and material flow monitoring system
    - Implemented comprehensive RFID KPIs: Total Assets (5), Active Assets (4), RFID Readers (5/6 Online), Low Battery (1), Weak Signal (0), Avg Temperature (21.5°C)
    - Advanced asset management dashboard with real-time tracking of material batches, containers, pallets, and equipment
    - Four-tier filtering system: Search Assets, Zone Filter (production/storage/shipping/receiving/maintenance), Status Filter (active/inactive/maintenance/lost), Asset Type Filter
    - Detailed asset information display: RFID tag, asset name/code, current location, zone badges, status indicators, battery/signal monitoring, last seen timestamps
    - Interactive asset selection with comprehensive details panel showing material information, environmental data (temperature/humidity), and signal status with progress bars
    - RFID Reader Status monitoring with 6 industrial readers across facility zones, online/offline status tracking, and last ping timestamps
    - Asset Distribution analytics showing zone-based asset allocation with progress visualization
    - Integration with production orders and material management for complete factory workflow tracking
    - Industrial-grade database schema: RfidAsset, RfidLocationHistory, RfidReader with comprehensive field tracking
    - Complete backend API implementation with full CRUD operations for assets, readers, and location history
    - Real-time environmental monitoring (temperature, humidity), battery level tracking, and signal strength analysis
    - Professional cyberpunk-themed UI with scanning animations, status color coding, and industrial data visualization

- July 29, 2025: Added attribution footer with client branding to website:
  - Added footer to WaterSystemLayout showing "Husam Hammami - ASM - Hercules V2.0, Data Solutions Architect"
  - Integrated authentic Hercules logo image provided by client
  - Footer appears on all water system pages with blue accent line and professional styling
  - Adjusted main content height to accommodate footer display

- July 29, 2025: Enhanced Weighbridge Management with comprehensive Fleet Management System:
  - **Truck Management Integration**: Added full fleet management capabilities to weighbridge system
    - Created comprehensive truck database schema: trucks, drivers, truckAssignments, truckMaintenance tables
    - Implemented complete truck registration: license plate, make/model, year, capacity, owner company, contact details, status tracking
    - Added driver management: full profile with license info, contact details, medical checkups, emergency contacts, status management
    - Truck assignment system linking drivers to specific vehicles with active/inactive status tracking
    - Comprehensive maintenance tracking: scheduled/unscheduled maintenance, service providers, costs, parts replacement, mileage tracking
    - Enhanced weighbridge KPIs to include fleet metrics: Fleet Size, Active Drivers, Maintenance Due alongside weighbridge operations
    - Tabbed interface: Weighbridge Operations, Fleet Management, Driver Management, and Maintenance tabs
    - Complete backend API endpoints for all truck management operations (CRUD for trucks, drivers, assignments, maintenance)
    - Professional data tables with status badges, filtering, and action buttons for comprehensive fleet oversight
    - Database push completed successfully with authentic Saudi Arabian truck data and driver information
    - Integration maintains existing weighbridge functionality while adding complete fleet management workflow

- July 30, 2025: Completed comprehensive Hercules SFMS implementation with MASA DB1999 industrial mixing line structure:
  - **Hercules SFMS System Architecture**: Streamlined application to focus on Dashboard, Historical Reports, PLC Configuration, and Admin components
    - Implemented comprehensive PLC Configuration page with data block and address management following Siemens S7 standards
    - Added real-time PLC readings visualization with DB1999 integration for MASA mixing line data
    - Created complete database schema: plcDataBlocks, plcAddresses, plcReadings tables with proper relationships
    - Built full CRUD API endpoints for PLC configuration with proper validation and error handling
    - Enhanced sidebar navigation with PLC Configuration module for engineers to manage addresses
    - Implemented tabbed interface: PLC Addresses, Data Blocks, Live Readings with filtering and search capabilities
    - Created professional industrial UI with real-time connection status, data type badges, and action controls
    - Database successfully pushed with working PLC tables and seeded with production-ready sample data
  - **MASA DB1999 Mixing Line Structure**: Updated to match actual industrial Excel specification
    - Order_ID (DInt, offset 0), Order_Name (String[32], offset 4)
    - Batch_ID (Int, offset 38) 
    - Bin structure (Bins 1-11) with:
      - BinName (String[4], +0 from bin base)
      - MatCode (DInt, +6 from bin base)
      - MatName (String[25], +10 from bin base)
      - Qty_SP (Real, +37 from bin base)
      - Qty_Out (Real, +41 from bin base)
      - Dosed (Bool, +45 from bin base)
    - DBin_Reporting block at offset 472
  - **Industrial PLC Addressing**: Implemented correct Siemens S7 addressing format:
    - Real/Float values: DB1999.DBD{offset} (32-bit double word)
    - Integer values: DB1999.DBW{offset} (16-bit word)
    - DInt values: DB1999.DBD{offset} (32-bit double word)  
    - Boolean values: DB1999.DBX{offset}.0 (bit addressing with bit position)
    - String values: DB1999.DBB{offset} (byte addressing)
    - Proper byte offset calculation based on data type length
  - **System Rebranding**: Updated from water system references to generic "Hercules SFMS" industrial monitoring
    - Removed footer element and updated all branding to generic industrial use case
    - Maintained cyberpunk-themed UI with industrial monitoring aesthetics for manufacturing environments
- July 30, 2025: Restructured system to Al Masa model with three core components:
  - **Al Masa System Architecture**: Streamlined application to focus exclusively on Dashboard, Historical Reports, and Admin components
    - Removed all secondary modules (Material, Storage, Production, Recipes, RFID, Weighbridge, Microdosing, Truck Management, Alarms, Engineering, Predictive Maintenance)
    - Updated navigation to show only 3 core components: Dashboard, Historical Reports (with PLC integration), and Admin
    - Restructured routing from 12+ routes to 3 core routes for cleaner Al Masa implementation
    - Removed unused imports and dependencies while maintaining full functionality of remaining components
  - **Enhanced Historical Reports with Direct PLC Integration**: Added comprehensive PLC DB number and offset configuration
    - Added new PLCReportData interface with plcDbNumber, plcOffset, and plcDataType fields for direct hardware integration
    - Implemented PLCDataMapping interface for managing PLC memory address configurations
    - Created PLCConfigurationTable component showing DB numbers (DB100-DB150), offsets, data types (int/float/str), and PLC addresses
    - Enhanced data generation to include realistic PLC DB mappings based on material types and production lines
    - PLC addresses follow Siemens S7 format: DB{number}.DB{prefix}{offset} (DBW for int, DBD for float, DBB for string)
    - Added connection status monitoring and last value tracking for each PLC data point
    - Integration supports direct reading from PLC DB numbers and offsets for historical data collection
  - **Al Masa Branding Integration**: Updated system descriptions and navigation labels
    - Changed Historical Reports description to "PLC Data Reports & Analytics with DB Numbers"
    - Updated Dashboard description to "Al Masa Production Intelligence Dashboard"
    - Maintained Admin component for "System Administration & PLC Configuration"
    - Focused system on direct PLC data integration for industrial manufacturing environment

- July 30, 2025: Added PLC/SCADA Connection Configuration to Admin Panel:
  - **PLC Connection Settings UI**: Added comprehensive PLC/SCADA connection configuration section
    - IP address input for direct PLC connection
    - Port configuration (default 102 for S7 protocol)
    - PLC type selection (S7-300, S7-400, S7-1200, S7-1500)
    - Rack and slot number configuration
    - Connection timeout and retry attempts settings
    - Real-time connection status display
    - Test connection functionality with visual feedback
  - **Backend Integration**: Created database schema and API endpoints
    - Added plcConnectionSettings table to store connection configuration
    - Created REST API endpoints: GET, PUT for settings, POST for connection testing
    - Integrated with existing PLC infrastructure for real-time data retrieval
    - Connection settings persist across sessions
  - **Production-Ready Features**: 
    - Live connection testing with success/error feedback
    - Last connection test timestamp tracking
    - ISO-on-TCP (RFC1006) protocol support
    - Direct integration with DB1999 (MASA Mix Line) for data retrieval

## User Preferences

Preferred communication style: Simple, everyday language.