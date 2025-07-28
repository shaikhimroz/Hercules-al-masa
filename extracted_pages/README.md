# Water Management System - Reports & Admin Pages

This package contains the extracted PLC Reports and Admin pages from the Fakieh Water Management System.

## Contents

- `PLCReports.tsx` - Comprehensive production reporting system with multiple report types
- `Admin.tsx` - System administration with email configuration and report scheduling

## Features

### PLC Reports Page
- Daily, Weekly, Monthly, Detailed, and Material Consumption reports
- Advanced filtering by date range, production lines, bins, and batches
- Export functionality for Excel, PDF, and CSV formats
- Compact layout with integrated filter controls
- Real-time data visualization with charts and tables

### Admin Page
- Email report scheduling with customizable content
- SMTP profile management for email configuration
- Logo upload functionality
- Report type selection (Daily, Weekly, Monthly, Material Consumption, Detailed)
- Test email functionality

## Technology Stack
- React with TypeScript
- Tailwind CSS for styling
- shadcn/ui components
- Lucide React icons
- Chart.js for data visualization

## Installation

1. Copy the files to your React project
2. Install required dependencies:
   ```bash
   npm install @radix-ui/react-tabs @radix-ui/react-select lucide-react
   ```
3. Ensure Tailwind CSS is configured in your project
4. Import and use the components in your application

## Usage

```tsx
import PLCReports from './PLCReports'
import Admin from './Admin'

// Use in your routing system
<Route path="/plc-reports" component={PLCReports} />
<Route path="/admin" component={Admin} />
```

## Styling

The components use a cyberpunk-themed industrial design with:
- Dark mode support with light mode fallback
- Professional blue/cyan color scheme
- Compact, space-efficient layouts
- Responsive design for mobile and desktop

## Data Integration

The components are designed to work with production data sources. Update the mock data sections with your actual API endpoints for:
- Production metrics
- Facility information
- User management
- Email configuration

Generated from Fakieh Water Management System
Date: July 28, 2025