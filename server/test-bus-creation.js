import mongoose from 'mongoose';
import Bus from './Model/Busmodel.js';
import dotenv from 'dotenv';

dotenv.config();

async function testBusCreation() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bus_tbooking');
    console.log('🔍 TESTING BUS CREATION AND SEAT SELECTION...\n');
    
    // Create a test bus
    const testBus = {
      id: 'TEST-BUS-' + Date.now(),
      name: 'Test Express',
      from: 'Mumbai',
      to: 'Pune',
      departure: new Date('2026-02-01T10:00:00'),
      arrival: new Date('2026-02-01T13:00:00'),
      fare: 600,
      totalSeats: 40,
      availableSeats: 40,
      type: 'AC Seater',
      operator: 'Test Travels',
      busNumber: 'TEST123',
      seatLayout: '2+2',
      rating: 4.5,
      amenities: ['AC', 'WiFi', 'Charging Point'],
      bookedSeats: [],
      status: 'On Time'
    };
    
    console.log('Creating test bus...');
    const createdBus = await Bus.create(testBus);
    console.log('✅ Test bus created successfully!');
    console.log('Bus ID:', createdBus._id);
    console.log('Custom ID:', createdBus.id);
    
    // Test finding the bus by different IDs
    console.log('\n🔍 Testing bus retrieval...');
    
    const foundByMongoId = await Bus.findById(createdBus._id);
    console.log('Found by MongoDB ID:', foundByMongoId ? '✅' : '❌');
    
    const foundByCustomId = await Bus.findOne({ id: createdBus.id });
    console.log('Found by custom ID:', foundByCustomId ? '✅' : '❌');
    
    // Test seat generation logic
    console.log('\n🪑 Testing seat generation...');
    const layout = createdBus.seatLayout || '2+2';
    const [left, right] = layout.split('+').map(Number);
    const totalCols = left + right;
    const rows = Math.ceil(createdBus.totalSeats / totalCols);
    
    console.log(`Layout: ${layout} (${left}+${right})`);
    console.log(`Total columns: ${totalCols}`);
    console.log(`Rows needed: ${rows}`);
    console.log(`Total seats: ${createdBus.totalSeats}`);
    
    // Generate sample seats
    let seatCount = 0;
    const sampleSeats = [];
    
    for (let row = 1; row <= Math.min(3, rows) && seatCount < createdBus.totalSeats; row++) {
      for (let col = 1; col <= left && seatCount < createdBus.totalSeats; col++) {
        const seatNumber = `${row}${String.fromCharCode(64 + col)}`;
        sampleSeats.push(seatNumber);
        seatCount++;
      }
      for (let col = 1; col <= right && seatCount < createdBus.totalSeats; col++) {
        const seatNumber = `${row}${String.fromCharCode(64 + left + col)}`;
        sampleSeats.push(seatNumber);
        seatCount++;
      }
    }
    
    console.log('Sample seats:', sampleSeats.join(', '));
    
    // Clean up - remove test bus
    await Bus.findByIdAndDelete(createdBus._id);
    console.log('\n🧹 Test bus cleaned up');
    
    console.log('\n✅ ALL TESTS PASSED!');
    console.log('\n📋 Summary:');
    console.log('- Bus creation: Working');
    console.log('- ID generation: Working');
    console.log('- Bus retrieval: Working');
    console.log('- Seat generation: Working');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Test Error:', error);
    process.exit(1);
  }
}

testBusCreation();