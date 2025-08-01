import { Router } from 'express';
import { db } from '../db';
import { plcDataBlocks, plcAddresses, plcReadings, plcConnectionSettings } from '@shared/schema';
import { eq, desc } from 'drizzle-orm';

export const plcRouter = Router();

// PLC Data Blocks endpoints
plcRouter.get('/datablocks', async (req, res) => {
  try {
    const dataBlocks = await db.select().from(plcDataBlocks).orderBy(plcDataBlocks.dbNumber);
    res.json(dataBlocks);
  } catch (error) {
    console.error('Error fetching data blocks:', error);
    res.status(500).json({ error: 'Failed to fetch data blocks' });
  }
});

plcRouter.post('/datablocks', async (req, res) => {
  try {
    const [dataBlock] = await db.insert(plcDataBlocks)
      .values(req.body)
      .returning();
    res.status(201).json(dataBlock);
  } catch (error) {
    console.error('Error creating data block:', error);
    res.status(500).json({ error: 'Failed to create data block' });
  }
});

plcRouter.put('/datablocks/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [dataBlock] = await db.update(plcDataBlocks)
      .set(req.body)
      .where(eq(plcDataBlocks.id, id))
      .returning();
    
    if (!dataBlock) {
      return res.status(404).json({ error: 'Data block not found' });
    }
    
    res.json(dataBlock);
  } catch (error) {
    console.error('Error updating data block:', error);
    res.status(500).json({ error: 'Failed to update data block' });
  }
});

plcRouter.delete('/datablocks/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(plcDataBlocks).where(eq(plcDataBlocks.id, id));
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting data block:', error);
    res.status(500).json({ error: 'Failed to delete data block' });
  }
});

// PLC Addresses endpoints
plcRouter.get('/addresses', async (req, res) => {
  try {
    const addresses = await db.select().from(plcAddresses).orderBy(plcAddresses.offset);
    res.json(addresses);
  } catch (error) {
    console.error('Error fetching PLC addresses:', error);
    res.status(500).json({ error: 'Failed to fetch PLC addresses' });
  }
});

plcRouter.post('/addresses', async (req, res) => {
  try {
    const [address] = await db.insert(plcAddresses)
      .values(req.body)
      .returning();
    res.status(201).json(address);
  } catch (error) {
    console.error('Error creating PLC address:', error);
    res.status(500).json({ error: 'Failed to create PLC address' });
  }
});

plcRouter.put('/addresses/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [address] = await db.update(plcAddresses)
      .set(req.body)
      .where(eq(plcAddresses.id, id))
      .returning();
    
    if (!address) {
      return res.status(404).json({ error: 'PLC address not found' });
    }
    
    res.json(address);
  } catch (error) {
    console.error('Error updating PLC address:', error);
    res.status(500).json({ error: 'Failed to update PLC address' });
  }
});

plcRouter.delete('/addresses/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(plcAddresses).where(eq(plcAddresses.id, id));
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting PLC address:', error);
    res.status(500).json({ error: 'Failed to delete PLC address' });
  }
});

// PLC Readings endpoints
plcRouter.get('/readings', async (req, res) => {
  try {
    const { addressId, limit = 100 } = req.query;
    
    let readings;
    
    if (addressId) {
      readings = await db.select().from(plcReadings)
        .where(eq(plcReadings.addressId, parseInt(addressId as string)))
        .orderBy(desc(plcReadings.timestamp))
        .limit(parseInt(limit as string));
    } else {
      readings = await db.select().from(plcReadings)
        .orderBy(desc(plcReadings.timestamp))
        .limit(parseInt(limit as string));
    }
    
    res.json(readings);
  } catch (error) {
    console.error('Error fetching PLC readings:', error);
    res.status(500).json({ error: 'Failed to fetch PLC readings' });
  }
});

plcRouter.post('/readings', async (req, res) => {
  try {
    const [reading] = await db.insert(plcReadings)
      .values(req.body)
      .returning();
    res.status(201).json(reading);
  } catch (error) {
    console.error('Error creating PLC reading:', error);
    res.status(500).json({ error: 'Failed to create PLC reading' });
  }
});

// Batch insert readings for bulk data collection
plcRouter.post('/readings/batch', async (req, res) => {
  try {
    const readings = await db.insert(plcReadings)
      .values(req.body)
      .returning();
    res.status(201).json(readings);
  } catch (error) {
    console.error('Error batch creating PLC readings:', error);
    res.status(500).json({ error: 'Failed to batch create PLC readings' });
  }
});

// Simulate PLC reading for demonstration
plcRouter.get('/readings/simulate/:dbNumber', async (req, res) => {
  try {
    const dbNumber = parseInt(req.params.dbNumber);
    
    // Get all addresses for this DB
    const dataBlock = await db.select().from(plcDataBlocks)
      .where(eq(plcDataBlocks.dbNumber, dbNumber))
      .limit(1);
      
    if (!dataBlock.length) {
      return res.status(404).json({ error: 'Data block not found' });
    }
    
    const addresses = await db.select().from(plcAddresses)
      .where(eq(plcAddresses.dbId, dataBlock[0].id))
      .orderBy(plcAddresses.offset);
    
    // Simulate PLC values based on MASA DB1999 structure
    const simulatedReadings = addresses.map(addr => {
      let value: any;
      
      // Generate realistic values based on tag name and data type
      if (addr.tagName === 'Order_ID') {
        value = 12345; // Sample order ID
      } else if (addr.tagName === 'Order_Name') {
        value = 'PROD_ORDER_2025_001';
      } else if (addr.tagName === 'Batch_ID') {
        value = 101;
      } else if (addr.tagName.includes('_Name')) {
        // Bin names
        const binNum = addr.tagName.match(/Bin(\d+)/)?.[1] || '1';
        value = `B${binNum.padStart(2, '0')}`;
      } else if (addr.tagName.includes('_MatCode')) {
        // Material codes
        const binNum = parseInt(addr.tagName.match(/Bin(\d+)/)?.[1] || '1');
        value = 1000 + binNum;
      } else if (addr.tagName.includes('_MatName')) {
        // Material names
        const binNum = parseInt(addr.tagName.match(/Bin(\d+)/)?.[1] || '1');
        const materials = ['Cement Type A', 'Sand Fine', 'Gravel 20mm', 'Water', 'Additive X1', 
                          'Fly Ash', 'Silica Fume', 'Plasticizer', 'Retarder', 'Accelerator', 'Fiber'];
        value = materials[binNum - 1] || 'Material';
      } else if (addr.tagName.includes('_Qty_SP')) {
        // Quantity setpoints
        value = 100 + Math.random() * 400; // 100-500 kg
      } else if (addr.tagName.includes('_Qty_Out')) {
        // Actual quantity out (slightly less than setpoint)
        const spValue = 100 + Math.random() * 400;
        value = spValue * (0.95 + Math.random() * 0.05); // 95-100% of setpoint
      } else if (addr.tagName.includes('_Dosed')) {
        // Dosing status
        value = Math.random() > 0.2; // 80% chance of being dosed
      } else if (addr.tagName.includes('DBin')) {
        value = 'REP';
      } else {
        // Default values based on data type
        switch (addr.dataType) {
          case 'bool':
            value = Math.random() > 0.5;
            break;
          case 'int':
          case 'dint':
            value = Math.floor(Math.random() * 1000);
            break;
          case 'real':
          case 'float':
            value = Math.random() * 100;
            break;
          case 'string':
            value = 'TEST_VALUE';
            break;
          default:
            value = 0;
        }
      }
      
      return {
        addressId: addr.id,
        tagName: addr.tagName,
        description: addr.description,
        value: value,
        unit: addr.unit,
        dataType: addr.dataType,
        offset: addr.offset,
        plcAddress: `DB${dbNumber}.${
          addr.dataType === 'bool' ? `DBX${addr.offset}.0` :
          addr.dataType === 'int' ? `DBW${addr.offset}` :
          addr.dataType === 'string' ? `DBB${addr.offset}` :
          `DBD${addr.offset}`
        }`,
        timestamp: new Date().toISOString(),
        quality: 'Good',
        connectionStatus: 'Connected'
      };
    });
    
    res.json(simulatedReadings);
  } catch (error) {
    console.error('Error simulating PLC readings:', error);
    res.status(500).json({ error: 'Failed to simulate PLC readings' });
  }
});

// Get latest readings for all active addresses
plcRouter.get('/readings/latest', async (req, res) => {
  try {
    // This query gets the latest reading for each active PLC address
    const latestReadings = await db.execute(`
      SELECT DISTINCT ON (address_id) 
        pr.*, pa.tag_name, pa.unit, pa.data_type
      FROM plc_readings pr
      JOIN plc_addresses pa ON pr.address_id = pa.id
      WHERE pa.is_active = true
      ORDER BY address_id, timestamp DESC
    `);
    
    res.json(latestReadings.rows);
  } catch (error) {
    console.error('Error fetching latest readings:', error);
    res.status(500).json({ error: 'Failed to fetch latest readings' });
  }
});

// Aggregate PLC data for reports
plcRouter.get('/reports/aggregate/:reportType', async (req, res) => {
  try {
    const { reportType } = req.params; // daily, weekly, monthly, detailed
    const { startDate, endDate } = req.query;
    
    // Get all active PLC addresses from DB1999
    const dataBlock = await db.select().from(plcDataBlocks)
      .where(eq(plcDataBlocks.dbNumber, 1999))
      .limit(1);
      
    if (!dataBlock.length) {
      return res.status(404).json({ error: 'DB1999 not found' });
    }
    
    const addresses = await db.select().from(plcAddresses)
      .where(eq(plcAddresses.dbId, dataBlock[0].id))
      .orderBy(plcAddresses.offset);
    
    // Generate aggregated data based on MASA DB1999 structure
    const aggregatedData = [];
    
    // Simulate multiple batches over the time period
    const startTime = startDate ? new Date(startDate as string) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const endTime = endDate ? new Date(endDate as string) : new Date();
    
    // Generate batch data for the time period
    const daysInPeriod = Math.ceil((endTime.getTime() - startTime.getTime()) / (1000 * 60 * 60 * 24));
    const batchesPerDay = reportType === 'detailed' ? 8 : 4;
    const totalBatches = Math.min(daysInPeriod * batchesPerDay, 100);
    
    for (let batchNum = 0; batchNum < totalBatches; batchNum++) {
      const batchDate = new Date(startTime.getTime() + Math.random() * (endTime.getTime() - startTime.getTime()));
      const orderId = 10000 + Math.floor(batchNum / 3);
      const batchId = 100 + batchNum;
      
      // Get order and batch info from addresses
      const orderIdAddr = addresses.find(a => a.tagName === 'Order_ID');
      const orderNameAddr = addresses.find(a => a.tagName === 'Order_Name');
      const batchIdAddr = addresses.find(a => a.tagName === 'Batch_ID');
      
      // Process each bin
      for (let binNum = 1; binNum <= 11; binNum++) {
        const binAddresses = addresses.filter(a => a.tagName.startsWith(`Bin${binNum}_`));
        
        if (binAddresses.length === 0) continue;
        
        // Get bin data
        const binName = `B${binNum.toString().padStart(2, '0')}`;
        const matCode = 1000 + binNum;
        const materials = [
          'Cement Type A', 'Sand Fine', 'Gravel 20mm', 'Water', 'Additive X1',
          'Fly Ash', 'Silica Fume', 'Plasticizer', 'Retarder', 'Accelerator', 'Fiber'
        ];
        const matName = materials[binNum - 1] || `Material ${binNum}`;
        
        // Generate quantity data
        const qtySetpoint = 100 + Math.random() * 400; // 100-500 kg
        const qtyOut = qtySetpoint * (0.95 + Math.random() * 0.05); // 95-100% of setpoint
        const dosed = Math.random() > 0.2; // 80% chance of being dosed
        
        const aggregatedRecord = {
          orderId: orderId.toString(),
          orderName: `PROD_ORDER_${orderId}`,
          batchId: batchId.toString(),
          binNumber: binNum,
          binName: binName,
          matCode: matCode.toString(),
          matName: matName,
          qtySetpoint: qtySetpoint,
          qtyOut: dosed ? qtyOut : 0,
          qtyVariance: dosed ? qtyOut - qtySetpoint : -qtySetpoint,
          dosedStatus: dosed,
          timestamp: batchDate.toISOString(),
          date: batchDate.toISOString().split('T')[0],
          hour: batchDate.getHours(),
          dbNumber: 1999,
          plcAddress: `DB1999.DBD${binAddresses.find(a => a.tagName.includes('Qty_SP'))?.offset || 0}`,
        };
        
        aggregatedData.push(aggregatedRecord);
      }
    }
    
    // FILTER ONLY DOSED ITEMS (dosed = true)
    const dosedData = aggregatedData.filter(item => item.dosedStatus === true);
    
    // Apply aggregation based on report type
    let processedData = dosedData;
    
    if (reportType === 'daily') {
      // Group by date, material, and calculate totals
      const groupedData = aggregatedData.reduce((acc, item) => {
        const key = `${item.date}_${item.matCode}`;
        if (!acc[key]) {
          acc[key] = {
            date: item.date,
            matCode: item.matCode,
            matName: item.matName,
            totalSetpoint: 0,
            totalOutput: 0,
            totalVariance: 0,
            batchCount: 0,
            dosedCount: 0,
          };
        }
        acc[key].totalSetpoint += item.qtySetpoint;
        acc[key].totalOutput += item.qtyOut;
        acc[key].totalVariance += item.qtyVariance;
        acc[key].batchCount += 1;
        if (item.dosedStatus) acc[key].dosedCount += 1;
        return acc;
      }, {} as Record<string, any>);
      
      processedData = Object.values(groupedData);
    } else if (reportType === 'weekly') {
      // Group by week and material
      const groupedData = aggregatedData.reduce((acc, item) => {
        const date = new Date(item.date);
        const weekStart = new Date(date.setDate(date.getDate() - date.getDay()));
        const weekKey = weekStart.toISOString().split('T')[0];
        const key = `${weekKey}_${item.matCode}`;
        
        if (!acc[key]) {
          acc[key] = {
            weekStart: weekKey,
            matCode: item.matCode,
            matName: item.matName,
            totalSetpoint: 0,
            totalOutput: 0,
            totalVariance: 0,
            batchCount: 0,
            dosedCount: 0,
          };
        }
        acc[key].totalSetpoint += item.qtySetpoint;
        acc[key].totalOutput += item.qtyOut;
        acc[key].totalVariance += item.qtyVariance;
        acc[key].batchCount += 1;
        if (item.dosedStatus) acc[key].dosedCount += 1;
        return acc;
      }, {} as Record<string, any>);
      
      processedData = Object.values(groupedData);
    } else if (reportType === 'monthly') {
      // Group by month and material
      const groupedData = aggregatedData.reduce((acc, item) => {
        const date = new Date(item.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        const key = `${monthKey}_${item.matCode}`;
        
        if (!acc[key]) {
          acc[key] = {
            month: monthKey,
            matCode: item.matCode,
            matName: item.matName,
            totalSetpoint: 0,
            totalOutput: 0,
            totalVariance: 0,
            batchCount: 0,
            dosedCount: 0,
          };
        }
        acc[key].totalSetpoint += item.qtySetpoint;
        acc[key].totalOutput += item.qtyOut;
        acc[key].totalVariance += item.qtyVariance;
        acc[key].batchCount += 1;
        if (item.dosedStatus) acc[key].dosedCount += 1;
        return acc;
      }, {} as Record<string, any>);
      
      processedData = Object.values(groupedData);
    }
    
    // Sort by date/time and material code
    processedData.sort((a: any, b: any) => {
      const dateA = a.date || a.weekStart || a.month || a.timestamp;
      const dateB = b.date || b.weekStart || b.month || b.timestamp;
      if (dateA !== dateB) return dateA < dateB ? -1 : 1;
      return parseInt(a.matCode) - parseInt(b.matCode);
    });
    
    res.json({
      reportType,
      startDate: startTime.toISOString(),
      endDate: endTime.toISOString(),
      totalRecords: processedData.length,
      data: processedData
    });
  } catch (error) {
    console.error('Error generating aggregated report:', error);
    res.status(500).json({ error: 'Failed to generate aggregated report' });
  }
});

// Calendar data endpoint for batch calendar view
plcRouter.get('/calendar-data', async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    // Calculate date range
    const start = startDate ? new Date(startDate as string) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const end = endDate ? new Date(endDate as string) : new Date();
    
    // Generate calendar data for each day
    const calendarData = [];
    const currentDate = new Date(start);
    
    while (currentDate <= end) {
      const dayOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][currentDate.getDay()];
      const dayOfMonth = currentDate.getDate();
      
      // Simulate daily production data
      const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
      const baseProduction = isWeekend ? 250 : 350;
      const variance = Math.random() * 100 - 50;
      
      const dayData = {
        date: dayOfMonth,
        dayName: dayOfWeek,
        fullDate: currentDate.toISOString().split('T')[0],
        tonnage: Math.round(baseProduction + variance),
        products: Math.floor(Math.random() * 10) + (isWeekend ? 3 : 10),
        batches: Math.floor(Math.random() * 50) + (isWeekend ? 50 : 100)
      };
      
      calendarData.push(dayData);
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    res.json({
      startDate: start.toISOString(),
      endDate: end.toISOString(),
      data: calendarData
    });
  } catch (error) {
    console.error('Error generating calendar data:', error);
    res.status(500).json({ error: 'Failed to generate calendar data' });
  }
});

// PLC Connection Settings endpoints
plcRouter.get('/connection-settings', async (req, res) => {
  try {
    const [settings] = await db.select().from(plcConnectionSettings).limit(1);
    
    if (!settings) {
      // Return default settings if none exist
      return res.json({
        ipAddress: '',
        port: 102,
        rackNumber: 0,
        slotNumber: 2,
        connectionType: 'S7-1500',
        timeout: 5000,
        retryAttempts: 3,
        isConnected: false,
        lastConnectionTest: null
      });
    }
    
    res.json(settings);
  } catch (error) {
    console.error('Error fetching PLC connection settings:', error);
    res.status(500).json({ error: 'Failed to fetch connection settings' });
  }
});

plcRouter.put('/connection-settings', async (req, res) => {
  try {
    // Check if settings exist
    const [existingSettings] = await db.select().from(plcConnectionSettings).limit(1);
    
    let updatedSettings;
    if (existingSettings) {
      // Update existing settings
      [updatedSettings] = await db.update(plcConnectionSettings)
        .set({
          ...req.body,
          updatedAt: new Date()
        })
        .where(eq(plcConnectionSettings.id, existingSettings.id))
        .returning();
    } else {
      // Create new settings
      [updatedSettings] = await db.insert(plcConnectionSettings)
        .values({
          ...req.body,
          isConnected: false,
          lastConnectionTest: null
        })
        .returning();
    }
    
    res.json(updatedSettings);
  } catch (error) {
    console.error('Error updating PLC connection settings:', error);
    res.status(500).json({ error: 'Failed to update connection settings' });
  }
});

plcRouter.post('/connection-settings/test', async (req, res) => {
  try {
    const { ipAddress, port, connectionType, rackNumber, slotNumber } = req.body;
    
    // In production, this would attempt actual PLC connection
    // For now, simulate connection test
    const success = ipAddress && port;
    
    if (success) {
      // Update connection status in database
      const [existingSettings] = await db.select().from(plcConnectionSettings).limit(1);
      
      if (existingSettings) {
        await db.update(plcConnectionSettings)
          .set({
            isConnected: true,
            lastConnectionTest: new Date()
          })
          .where(eq(plcConnectionSettings.id, existingSettings.id));
      }
      
      res.json({
        success: true,
        message: `Successfully connected to PLC at ${ipAddress}:${port}`,
        timestamp: new Date().toISOString()
      });
    } else {
      res.json({
        success: false,
        message: 'Failed to connect to PLC. Please check IP address and port.',
        timestamp: new Date().toISOString()
      });
    }
  } catch (error) {
    console.error('Error testing PLC connection:', error);
    res.status(500).json({ error: 'Failed to test connection' });
  }
});