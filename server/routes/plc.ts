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