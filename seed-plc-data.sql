-- Seed PLC Configuration Data
INSERT INTO plc_data_blocks (db_number, description, is_active) VALUES 
(1999, 'MASA Production Data Block', true),
(2000, 'Material Consumption Block', true);

-- Get the IDs of the data blocks we just inserted
-- For DB1999 (assuming it gets ID 1)
INSERT INTO plc_addresses (db_id, offset, data_type, length, tag_name, description, unit, order_id, batch_id, material_code, read_interval, is_active) VALUES 
(1, 0, 'float', 1, 'Production_Rate_Line1', 'Production rate for line 1', 'kg/hr', 'ORD001', 'BATCH001', 'MAT001', 5000, true),
(1, 4, 'int', 1, 'Line1_Status', 'Production line 1 status', '', 'ORD001', 'BATCH001', 'MAT001', 3000, true),
(1, 8, 'float', 1, 'Material_Consumption_Rate', 'Raw material consumption rate', 'kg/hr', 'ORD001', 'BATCH001', 'MAT002', 10000, true),
(1, 12, 'float', 1, 'Temperature_Line1', 'Process temperature line 1', '°C', 'ORD001', 'BATCH001', 'MAT001', 2000, true),
(1, 16, 'int', 1, 'Alarm_Status', 'System alarm status', '', 'ORD001', 'BATCH001', 'MAT001', 1000, true);

-- For DB2000 (assuming it gets ID 2)
INSERT INTO plc_addresses (db_id, offset, data_type, length, tag_name, description, unit, order_id, batch_id, material_code, read_interval, is_active) VALUES 
(2, 0, 'float', 1, 'Material_A_Consumption', 'Material A consumption rate', 'kg/hr', 'ORD001', 'BATCH001', 'MAT003', 8000, true),
(2, 4, 'float', 1, 'Material_B_Consumption', 'Material B consumption rate', 'kg/hr', 'ORD001', 'BATCH001', 'MAT004', 8000, true),
(2, 8, 'int', 1, 'Batch_Counter', 'Current batch counter', 'units', 'ORD001', 'BATCH001', 'MAT001', 15000, true);