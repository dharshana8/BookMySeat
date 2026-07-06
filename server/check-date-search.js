import mongoose from 'mongoose';
import Bus from './Model/Busmodel.js';
import dotenv from 'dotenv';

dotenv.config();

async function fixDateSearch() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bus_tbooking');
    console.log('🔍 CHECKING DATE-SPECIFIC BUS SEARCH...\n');
    
    // Test search for Feb 1, 2026
    const searchDate = '2026-02-01';
    const from = 'Mumbai';
    const to = 'Pune';
    
    console.log(`Searching for: ${from} → ${to} on ${searchDate}`);
    
    // Build query like the controller does
    const q = {};
    if (from) q.from = new RegExp(from, 'i');
    if (to) q.to = new RegExp(to, 'i');
    
    if (searchDate) {
      const date = new Date(searchDate);
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      q.departure = { $gte: startDate, $lte: endDate };
    }
    
    console.log('Query:', JSON.stringify(q, null, 2));
    
    const buses = await Bus.find(q).limit(10);
    console.log(`\nFound ${buses.length} buses for Feb 1, 2026:`);
    
    buses.forEach((bus, idx) => {
      const depDate = new Date(bus.departure);
      console.log(`${idx + 1}. ${bus.name}: ${bus.from} → ${bus.to}`);
      console.log(`   Date: ${depDate.toLocaleDateString('en-IN')}`);
      console.log(`   Time: ${depDate.toLocaleTimeString('en-IN')}`);
      console.log(`   ID: ${bus.id || bus._id}`);
      console.log('');
    });
    
    // Also check Jan 31 buses
    console.log('\n--- Checking Jan 31 buses for comparison ---');
    const jan31Query = {
      from: new RegExp(from, 'i'),
      to: new RegExp(to, 'i'),
      departure: {
        $gte: new Date('2026-01-31T00:00:00.000Z'),
        $lte: new Date('2026-01-31T23:59:59.999Z')
      }
    };
    
    const jan31Buses = await Bus.find(jan31Query).limit(5);
    console.log(`Found ${jan31Buses.length} buses for Jan 31, 2026:`);
    
    jan31Buses.forEach((bus, idx) => {
      const depDate = new Date(bus.departure);
      console.log(`${idx + 1}. ${bus.name}: ${depDate.toLocaleDateString('en-IN')} at ${depDate.toLocaleTimeString('en-IN')}`);
    });
    
    if (buses.length === 0) {
      console.log('\n⚠️ No buses found for Feb 1. This might be why you\'re seeing Jan 31 buses.');
      console.log('The system might be falling back to available buses.');
    } else {
      console.log('\n✅ Buses are available for Feb 1. The issue might be in the frontend routing.');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

fixDateSearch();