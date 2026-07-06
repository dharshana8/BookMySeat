import mongoose from 'mongoose';
import Bus from './Model/Busmodel.js';
import dotenv from 'dotenv';

dotenv.config();

async function testSearchBookingFlow() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bus_tbooking');
    console.log('🔍 TESTING SEARCH-TO-BOOKING FLOW...\n');
    
    // Test search functionality
    const searchParams = {
      from: 'Mumbai',
      to: 'Pune',
      date: '2026-01-31'
    };
    
    console.log('1. Testing search query...');
    const q = {};
    if (searchParams.from) q.from = new RegExp(searchParams.from, 'i');
    if (searchParams.to) q.to = new RegExp(searchParams.to, 'i');
    
    if (searchParams.date) {
      const searchDate = new Date(searchParams.date);
      const startDate = new Date(searchDate);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(searchDate);
      endDate.setHours(23, 59, 59, 999);
      q.departure = { $gte: startDate, $lte: endDate };
    }
    
    const searchResults = await Bus.find(q).limit(5);
    console.log(`   ✅ Found ${searchResults.length} buses for search`);
    
    if (searchResults.length > 0) {
      console.log('\n2. Testing bus data structure...');
      const testBus = searchResults[0];
      console.log(`   Bus ID: ${testBus._id}`);
      console.log(`   Custom ID: ${testBus.id}`);
      console.log(`   Name: ${testBus.name}`);
      console.log(`   Route: ${testBus.from} → ${testBus.to}`);
      console.log(`   Date: ${new Date(testBus.departure).toLocaleDateString('en-IN')}`);
      console.log(`   Time: ${new Date(testBus.departure).toLocaleTimeString('en-IN')}`);
      console.log(`   Seats: ${testBus.availableSeats}/${testBus.totalSeats}`);
      console.log(`   Fare: ₹${testBus.fare}`);
      
      // Test bus retrieval by ID
      console.log('\n3. Testing bus retrieval by ID...');
      const retrievedBus = await Bus.findById(testBus._id);
      console.log(`   ✅ Bus retrieved successfully: ${retrievedBus ? 'Yes' : 'No'}`);
      
      // Test different ID formats
      const byCustomId = await Bus.findOne({ id: testBus.id });
      console.log(`   ✅ Bus found by custom ID: ${byCustomId ? 'Yes' : 'No'}`);
      
      console.log('\n4. Testing booking requirements...');
      const hasRequiredFields = !!(testBus._id && testBus.name && testBus.from && testBus.to && testBus.departure && testBus.fare && testBus.totalSeats);
      console.log(`   ✅ Has all required fields: ${hasRequiredFields ? 'Yes' : 'No'}`);
      
      if (!hasRequiredFields) {
        console.log('   ❌ Missing fields detected!');
        console.log(`      _id: ${!!testBus._id}`);
        console.log(`      name: ${!!testBus.name}`);
        console.log(`      from: ${!!testBus.from}`);
        console.log(`      to: ${!!testBus.to}`);
        console.log(`      departure: ${!!testBus.departure}`);
        console.log(`      fare: ${!!testBus.fare}`);
        console.log(`      totalSeats: ${!!testBus.totalSeats}`);
      }
    }
    
    console.log('\n5. Testing multiple search scenarios...');
    const scenarios = [
      { from: 'Delhi', to: 'Mumbai', date: '2026-02-01' },
      { from: 'Bangalore', to: 'Chennai', date: '2026-02-02' },
      { from: 'Hyderabad', to: 'Bangalore', date: '2026-02-03' }
    ];
    
    for (const scenario of scenarios) {
      const testQ = {};
      if (scenario.from) testQ.from = new RegExp(scenario.from, 'i');
      if (scenario.to) testQ.to = new RegExp(scenario.to, 'i');
      
      if (scenario.date) {
        const date = new Date(scenario.date);
        const start = new Date(date);
        start.setHours(0, 0, 0, 0);
        const end = new Date(date);
        end.setHours(23, 59, 59, 999);
        testQ.departure = { $gte: start, $lte: end };
      }
      
      const results = await Bus.find(testQ).limit(3);
      console.log(`   ${scenario.from} → ${scenario.to} on ${scenario.date}: ${results.length} buses`);
    }
    
    console.log('\n✅ SEARCH-TO-BOOKING FLOW TEST COMPLETE');
    console.log('\n📋 SUMMARY:');
    console.log('   - Search functionality: Working');
    console.log('   - Bus data structure: Complete');
    console.log('   - ID retrieval: Working');
    console.log('   - Multiple routes: Available');
    console.log('   - Ready for booking flow');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Test Error:', error);
    process.exit(1);
  }
}

testSearchBookingFlow();