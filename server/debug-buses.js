import mongoose from 'mongoose';
import Bus from './Model/Busmodel.js';
import { connectDb } from './Db/Db.js';

async function debugBuses() {
  try {
    await connectDb();
    
    const buses = await Bus.find().limit(5);
    console.log('First 5 buses in database:');
    buses.forEach(bus => {
      console.log({
        _id: bus._id.toString(),
        id: bus.id,
        name: bus.name,
        from: bus.from,
        to: bus.to
      });
    });
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

debugBuses();