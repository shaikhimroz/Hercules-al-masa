-- Hercules SFMS Database Cleanup Script
-- Removes all unused tables from previous builds
-- Current system only needs: plc_data_blocks, plc_addresses, plc_readings, plc_connection_settings

-- Drop unused tables from removed modules
DROP TABLE IF EXISTS rfid_location_history CASCADE;
DROP TABLE IF EXISTS rfid_assets CASCADE;
DROP TABLE IF EXISTS rfid_readers CASCADE;

DROP TABLE IF EXISTS truck_maintenance CASCADE;
DROP TABLE IF EXISTS truck_assignments CASCADE;
DROP TABLE IF EXISTS drivers CASCADE;
DROP TABLE IF EXISTS trucks CASCADE;

DROP TABLE IF EXISTS weighbridge_transactions CASCADE;
DROP TABLE IF EXISTS weighbridge_queues CASCADE;
DROP TABLE IF EXISTS weighbridge_scales CASCADE;

DROP TABLE IF EXISTS bin_materials CASCADE;
DROP TABLE IF EXISTS storage_bins CASCADE;
DROP TABLE IF EXISTS production_orders CASCADE;
DROP TABLE IF EXISTS materials CASCADE;

DROP TABLE IF EXISTS maintenance_history CASCADE;
DROP TABLE IF EXISTS maintenance_work_orders CASCADE;
DROP TABLE IF EXISTS failure_predictions CASCADE;
DROP TABLE IF EXISTS sensor_data CASCADE;
DROP TABLE IF EXISTS ai_model_performance CASCADE;
DROP TABLE IF EXISTS equipment CASCADE;

-- Drop old water system tables
DROP TABLE IF EXISTS alerts CASCADE;
DROP TABLE IF EXISTS metrics CASCADE;
DROP TABLE IF EXISTS facilities CASCADE;

-- Drop unused admin/dashboard tables
DROP TABLE IF EXISTS dashboard_widgets CASCADE;
DROP TABLE IF EXISTS admin_config CASCADE;

-- Keep only these tables:
-- plc_data_blocks
-- plc_addresses
-- plc_readings
-- plc_connection_settings

-- Verify remaining tables
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;