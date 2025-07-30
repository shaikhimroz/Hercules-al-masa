import { Router } from 'express';
import { db } from '../db';
import { plcDataBlocks, plcAddresses, plcReadings } from '@shared/schema';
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