import mongoose from 'mongoose';
import Booking from './Model/Bookingmodel.js';
import Bus from './Model/Busmodel.js';
import dotenv from 'dotenv';

dotenv.config();

async function testResetBookings() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bus_tbooking');
    console.log('🧪 TESTING RESET BOOKINGS FUNCTIONALITY...\n');
    
    // Check current state
    const bookingsBefore = await Booking.countDocuments();
    const busesBefore = await Bus.find().select('id name bookedSeats availableSeats totalSeats');
    
    console.log(`📊 BEFORE RESET:`);
    console.log(`   - Total bookings: ${bookingsBefore}`);
    console.log(`   - Buses with booked seats: ${busesBefore.filter(b => b.bookedSeats && b.bookedSeats.length > 0).length}`);
    
    if (busesBefore.length > 0) {
      console.log(`   - Sample bus seats:`);
      busesBefore.slice(0, 3).forEach(bus => {
        console.log(`     * ${bus.name}: ${bus.availableSeats}/${bus.totalSeats} available, ${(bus.bookedSeats || []).length} booked`);
      });
    }
    
    // Perform reset
    console.log(`\n🔄 PERFORMING RESET...`);
    
    // Delete all bookings
    const deleteResult = await Booking.deleteMany({});
    console.log(`   - Deleted ${deleteResult.deletedCount} bookings`);
    
    // Reset all bus seats
    const buses = await Bus.find();
    let busesUpdated = 0;
    
    for (const bus of buses) {
      bus.bookedSeats = [];
      bus.availableSeats = bus.totalSeats || 40;
      bus.heldSeats = [];
      await bus.save();
      busesUpdated++;
    }
    
    console.log(`   - Reset ${busesUpdated} buses`);
    
    // Check final state
    const bookingsAfter = await Booking.countDocuments();
    const busesAfter = await Bus.find().select('id name bookedSeats availableSeats totalSeats');
    
    console.log(`\n📊 AFTER RESET:`);
    console.log(`   - Total bookings: ${bookingsAfter}`);
    console.log(`   - Buses with booked seats: ${busesAfter.filter(b => b.bookedSeats && b.bookedSeats.length > 0).length}`);
    
    if (busesAfter.length > 0) {
      console.log(`   - Sample bus seats:`);
      busesAfter.slice(0, 3).forEach(bus => {
        console.log(`     * ${bus.name}: ${bus.availableSeats}/${bus.totalSeats} available, ${(bus.bookedSeats || []).length} booked`);
      });
    }
    
    // Verify success
    const allBusesReset = busesAfter.every(bus => 
      (!bus.bookedSeats || bus.bookedSeats.length === 0) && 
      bus.availableSeats === bus.totalSeats
    );
    
    if (bookingsAfter === 0 && allBusesReset) {
      console.log(`\n✅ RESET SUCCESSFUL!`);
      console.log(`   - All bookings cleared`);
      console.log(`   - All bus seats reset`);
    } else {
      console.log(`\n❌ RESET INCOMPLETE:`);
      if (bookingsAfter > 0) console.log(`   - ${bookingsAfter} bookings still exist`);
      if (!allBusesReset) console.log(`   - Some buses still have booked seats`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Test Error:', error);
    process.exit(1);
  }
}

testResetBookings();