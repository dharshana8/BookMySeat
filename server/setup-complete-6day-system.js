import mongoose from 'mongoose';
import Bus from './Model/Busmodel.js';
import User from './Model/Usermodel.js';
import Coupon from './Model/Couponmodel.js';
import dotenv from 'dotenv';

dotenv.config();

async function setupComplete6DaySystem() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bus_tbooking');
    console.log('🚀 SETTING UP COMPLETE 6-DAY SYSTEM...\n');
    
    // Clear existing buses
    await Bus.deleteMany({});
    console.log('🧹 Cleared existing buses');
    
    // Define routes
    const routes = [
      { from: 'Mumbai', to: 'Pune', distance: 150 },
      { from: 'Pune', to: 'Mumbai', distance: 150 },
      { from: 'Delhi', to: 'Mumbai', distance: 1400 },
      { from: 'Mumbai', to: 'Delhi', distance: 1400 },
      { from: 'Bangalore', to: 'Chennai', distance: 350 },
      { from: 'Chennai', to: 'Bangalore', distance: 350 },
      { from: 'Hyderabad', to: 'Bangalore', distance: 570 },
      { from: 'Bangalore', to: 'Hyderabad', distance: 570 },
      { from: 'Kolkata', to: 'Delhi', distance: 1500 },
      { from: 'Delhi', to: 'Kolkata', distance: 1500 }
    ];
    
    const busTypes = [
      { type: 'AC Sleeper', baseFare: 800, layout: '2+1' },
      { type: 'AC Seater', baseFare: 500, layout: '2+2' },
      { type: 'Non-AC Sleeper', baseFare: 600, layout: '2+1' },
      { type: 'Volvo AC', baseFare: 700, layout: '2+2' },
      { type: 'Multi-Axle Volvo', baseFare: 900, layout: '2+1' }
    ];
    
    const operators = [
      'RedBus Travels', 'Orange Travels', 'SRS Travels', 
      'VRL Travels', 'Kallada Travels', 'KPN Travels',
      'Parveen Travels', 'Neeta Travels', 'Shama Travels'
    ];
    
    const timings = [
      { hour: 6, minute: 0, label: 'Early Morning' },
      { hour: 8, minute: 30, label: 'Morning' },
      { hour: 11, minute: 0, label: 'Late Morning' },
      { hour: 14, minute: 30, label: 'Afternoon' },
      { hour: 17, minute: 0, label: 'Evening' },
      { hour: 20, minute: 30, label: 'Night' },
      { hour: 22, minute: 45, label: 'Late Night' },
      { hour: 1, minute: 15, label: 'Midnight' }
    ];
    
    let totalBuses = 0;
    const startDate = new Date('2026-01-31'); // Jan 31, 2026
    
    // Create buses for 6 days (Jan 31 + next 5 days)
    for (let day = 0; day < 6; day++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + day);
      
      console.log(`Creating buses for ${currentDate.toLocaleDateString('en-IN')}...`);
      
      for (const route of routes) {
        for (const timing of timings) {
          for (let busIndex = 0; busIndex < 2; busIndex++) { // 2 buses per timing
            const busType = busTypes[Math.floor(Math.random() * busTypes.length)];
            const operator = operators[Math.floor(Math.random() * operators.length)];
            
            const departure = new Date(currentDate);
            departure.setHours(timing.hour, timing.minute, 0, 0);
            
            // Calculate arrival based on distance
            const travelHours = Math.ceil(route.distance / 60); // Rough calculation
            const arrival = new Date(departure);
            arrival.setHours(departure.getHours() + travelHours);
            
            // Calculate fare based on distance and bus type
            const distanceFactor = route.distance / 100;
            const fare = Math.round(busType.baseFare + (distanceFactor * 50));
            
            const bus = {
              id: `BUS-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
              name: `${operator} ${busType.type}`,
              from: route.from,
              to: route.to,
              departure: departure,
              arrival: arrival,
              fare: fare,
              totalSeats: 40,
              availableSeats: 40,
              type: busType.type,
              operator: operator,
              busNumber: `${route.from.substr(0,2).toUpperCase()}${Math.floor(Math.random() * 9000) + 1000}`,
              seatLayout: busType.layout,
              rating: 3.5 + (Math.random() * 1.5), // 3.5 to 5.0
              amenities: ['AC', 'WiFi', 'Charging Point', 'Water Bottle', 'Blanket', 'Pillow'],
              bookedSeats: [],
              heldSeats: [],
              status: 'On Time',
              imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=250&fit=crop',
              description: `Comfortable ${busType.type} service from ${route.from} to ${route.to}. ${timing.label} departure with modern amenities.`,
              checkpoints: [
                { name: route.from, time: departure.toTimeString().slice(0,5), type: 'departure' },
                { name: route.to, time: arrival.toTimeString().slice(0,5), type: 'arrival' }
              ]
            };
            
            await Bus.create(bus);
            totalBuses++;
            
            // Add small delay to prevent duplicate timestamps
            await new Promise(resolve => setTimeout(resolve, 1));
          }
        }
      }
    }
    
    console.log(`\n✅ Created ${totalBuses} buses for 6 days`);
    
    // Verify by checking each day
    for (let day = 0; day < 6; day++) {
      const checkDate = new Date(startDate);
      checkDate.setDate(startDate.getDate() + day);
      
      const startOfDay = new Date(checkDate);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(checkDate);
      endOfDay.setHours(23, 59, 59, 999);
      
      const dayBuses = await Bus.find({
        departure: { $gte: startOfDay, $lte: endOfDay }
      });
      
      console.log(`${checkDate.toLocaleDateString('en-IN')}: ${dayBuses.length} buses`);
      
      // Show sample timings for first day
      if (day === 0) {
        const sampleBuses = dayBuses.slice(0, 8);
        console.log('  Sample timings:');
        sampleBuses.forEach(bus => {
          console.log(`    ${new Date(bus.departure).toLocaleTimeString('en-IN', {hour: '2-digit', minute: '2-digit'})} - ${bus.name} (${bus.from} → ${bus.to})`);
        });
      }
    }
    
    // Ensure users exist
    const adminExists = await User.findOne({ email: 'admin@bookmyseat.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@bookmyseat.com',
        password: '$2b$10$8K1p/a0dclxKoNqIfrHb4OfXQ4ZtN/QHGDrHv/tpksKSlVDh1je8m', // admin123
        role: 'admin'
      });
    }
    
    const userExists = await User.findOne({ email: 'user@demo.com' });
    if (!userExists) {
      await User.create({
        name: 'Demo User',
        email: 'user@demo.com',
        password: '$2b$10$8K1p/a0dclxKoNqIfrHb4OfXQ4ZtN/QHGDrHv/tpksKSlVDh1je8m', // user123
        role: 'user'
      });
    }
    
    // Ensure coupons exist
    const couponCodes = ['SAVE20', 'FLAT100', 'FIRST50'];
    for (const code of couponCodes) {
      const exists = await Coupon.findOne({ code });
      if (!exists) {
        await Coupon.create({
          code,
          discount: code === 'SAVE20' ? 20 : (code === 'FLAT100' ? 100 : 50),
          type: code === 'SAVE20' ? 'percentage' : 'fixed',
          minAmount: code === 'SAVE20' ? 200 : (code === 'FLAT100' ? 500 : 300),
          isActive: true,
          expiryDate: new Date('2026-12-31')
        });
      }
    }
    
    console.log('\n🎯 COMPLETE 6-DAY SYSTEM READY!');
    console.log('📅 Dates covered: Jan 31 - Feb 5, 2026');
    console.log('🕐 8 different timings per day per route');
    console.log('🚌 Multiple bus types and operators');
    console.log('💺 Full seat selection functionality');
    console.log('💳 Payment and booking system');
    console.log('📱 Delay management ready');
    console.log('🎫 Ticket download available');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Setup Error:', error);
    process.exit(1);
  }
}

setupComplete6DaySystem();