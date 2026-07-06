import mongoose from 'mongoose';
import Bus from './Model/Busmodel.js';
import dotenv from 'dotenv';

dotenv.config();

async function debugSearch() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bus_tbooking');
    console.log('🔍 DEBUGGING SEARCH FUNCTIONALITY...\n');
    
    // Test the exact same query that the controller uses
    const from = 'Mumbai';
    const to = 'Pune';
    const date = '2026-01-31';
    
    console.log(`Testing search: ${from} → ${to} on ${date}`);
    
    // Build query exactly like the controller
    const q = {};
    if (from) q.from = new RegExp(from, 'i');
    if (to) q.to = new RegExp(to, 'i');
    
    if (date) {
      const searchDate = new Date(date);
      const startDate = new Date(searchDate);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(searchDate);
      endDate.setHours(23, 59, 59, 999);
      q.departure = { $gte: startDate, $lte: endDate };
    }
    
    console.log('Query object:', JSON.stringify(q, null, 2));
    
    const buses = await Bus.find(q)
      .select('-description -checkpoints')
      .sort({ departure: 1 })
      .lean()
      .limit(100);
    
    console.log(`\n✅ Found ${buses.length} buses`);
    
    if (buses.length > 0) {
      console.log('\nFirst 3 results:');
      buses.slice(0, 3).forEach((bus, idx) => {
        console.log(`${idx + 1}. ${bus.name}: ${bus.from} → ${bus.to}`);
        console.log(`   Departure: ${new Date(bus.departure).toLocaleString()}`);
        console.log(`   Fare: ₹${bus.fare}`);
        console.log(`   Available: ${bus.availableSeats}/${bus.totalSeats}`);
        console.log('');
      });
    }
    
    // Test without date filter
    console.log('\n--- Testing without date filter ---');
    const qNoDate = {};
    if (from) qNoDate.from = new RegExp(from, 'i');
    if (to) qNoDate.to = new RegExp(to, 'i');
    
    const busesNoDate = await Bus.find(qNoDate).limit(5);
    console.log(`Found ${busesNoDate.length} buses without date filter`);
    
    // Test with different date
    console.log('\n--- Testing with different dates ---');
    const dates = ['2026-02-01', '2026-02-02', '2026-02-03'];
    
    for (const testDate of dates) {
      const qTest = {};
      if (from) qTest.from = new RegExp(from, 'i');
      if (to) qTest.to = new RegExp(to, 'i');
      
      const searchDate = new Date(testDate);
      const startDate = new Date(searchDate);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(searchDate);
      endDate.setHours(23, 59, 59, 999);
      qTest.departure = { $gte: startDate, $lte: endDate };
      
      const testBuses = await Bus.find(qTest).limit(5);
      console.log(`${testDate}: ${testBuses.length} buses`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Debug Error:', error);
    process.exit(1);
  }
}

debugSearch();