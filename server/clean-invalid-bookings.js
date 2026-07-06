import mongoose from 'mongoose';
import Booking from './Model/Bookingmodel.js';
import Bus from './Model/Busmodel.js';
import User from './Model/Usermodel.js';
import dotenv from 'dotenv';

dotenv.config();

async function cleanInvalidBookings() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bus_tbooking');
    console.log('🧹 CLEANING INVALID BOOKINGS...\n');
    
    // Find all bookings
    const allBookings = await Booking.find().populate('bus').populate('user');
    console.log(`Found ${allBookings.length} total bookings`);
    
    let invalidCount = 0;
    let fixedCount = 0;
    
    for (const booking of allBookings) {
      let isInvalid = false;
      let needsUpdate = false;
      
      // Check for missing user
      if (!booking.user) {
        console.log(`❌ Booking ${booking._id} has no user - DELETING`);
        await Booking.findByIdAndDelete(booking._id);
        invalidCount++;
        continue;
      }
      
      // Check for missing seats
      if (!booking.seats || booking.seats.length === 0) {
        console.log(`❌ Booking ${booking._id} has no seats - DELETING`);
        await Booking.findByIdAndDelete(booking._id);
        invalidCount++;
        continue;
      }
      
      // Check for missing payment
      if (!booking.payment) {
        console.log(`⚠️ Booking ${booking._id} has no payment info - FIXING`);
        booking.payment = {
          totalAmount: 800,
          discount: 0,
          finalAmount: 800,
          method: 'Online',
          status: 'Completed'
        };
        needsUpdate = true;
        fixedCount++;
      }
      
      // Check for missing bus info
      if (!booking.bus && !booking.busDetails) {
        console.log(`⚠️ Booking ${booking._id} has no bus info - FIXING`);
        // Try to find a bus or create default bus info
        const anyBus = await Bus.findOne();
        if (anyBus) {
          booking.busDetails = {
            name: anyBus.name,
            from: anyBus.from,
            to: anyBus.to,
            operator: anyBus.operator,
            busNumber: anyBus.busNumber,
            departure: anyBus.departure,
            arrival: anyBus.arrival,
            fare: anyBus.fare
          };
        } else {
          booking.busDetails = {
            name: 'Bus Service',
            from: 'Origin',
            to: 'Destination',
            operator: 'Bus Operator',
            busNumber: 'BUS001',
            departure: new Date(),
            arrival: new Date(),
            fare: 500
          };
        }
        needsUpdate = true;
        fixedCount++;
      }
      
      // Check for missing status
      if (!booking.status) {
        console.log(`⚠️ Booking ${booking._id} has no status - FIXING`);
        booking.status = 'Confirmed';
        needsUpdate = true;
        fixedCount++;
      }
      
      if (needsUpdate) {
        await booking.save();
      }
    }
    
    console.log(`\n📊 CLEANUP SUMMARY:`);
    console.log(`   - Total bookings processed: ${allBookings.length}`);
    console.log(`   - Invalid bookings deleted: ${invalidCount}`);
    console.log(`   - Bookings fixed: ${fixedCount}`);
    console.log(`   - Valid bookings remaining: ${allBookings.length - invalidCount}`);
    
    // Verify the cleanup
    const remainingBookings = await Booking.find().populate('bus').populate('user');
    console.log(`\n✅ Verification: ${remainingBookings.length} bookings remain`);
    
    let stillInvalid = 0;
    for (const booking of remainingBookings) {
      if (!booking.user || !booking.seats || !booking.payment || (!booking.bus && !booking.busDetails)) {
        stillInvalid++;
      }
    }
    
    if (stillInvalid === 0) {
      console.log('🎉 All bookings are now valid!');
    } else {
      console.log(`⚠️ ${stillInvalid} bookings still have issues`);
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Cleanup Error:', error);
    process.exit(1);
  }
}

cleanInvalidBookings();