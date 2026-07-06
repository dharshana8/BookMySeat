import mongoose from 'mongoose';
import Bus from './Model/Busmodel.js';
import dotenv from 'dotenv';

dotenv.config();

async function fixNext5Days() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bus_tbooking');
    console.log('🔧 FIXING BUSES FOR NEXT 5 DAYS...\n');
    
    // Get today's date (Jan 31, 2026)
    const today = new Date('2026-01-31');
    const routes = [
      { from: 'Mumbai', to: 'Pune' },
      { from: 'Pune', to: 'Mumbai' },
      { from: 'Delhi', to: 'Mumbai' },
      { from: 'Mumbai', to: 'Delhi' },
      { from: 'Bangalore', to: 'Chennai' },
      { from: 'Chennai', to: 'Bangalore' },
      { from: 'Hyderabad', to: 'Bangalore' },
      { from: 'Bangalore', to: 'Hyderabad' }
    ];
    
    const busTypes = ['AC Sleeper', 'AC Seater', 'Non-AC Sleeper', 'Volvo AC'];
    const operators = ['RedBus Travels', 'Orange Travels', 'SRS Travels', 'VRL Travels', 'Kallada Travels'];
    
    let totalCreated = 0;
    
    // Create buses for next 5 days
    for (let day = 0; day < 5; day++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + day);
      
      console.log(`Creating buses for ${currentDate.toLocaleDateString('en-IN')}...`);
      
      for (const route of routes) {
        // Create 5 buses per route per day
        for (let busIndex = 0; busIndex < 5; busIndex++) {
          const departureHour = 6 + (busIndex * 3); // 6AM, 9AM, 12PM, 3PM, 6PM
          const departure = new Date(currentDate);
          departure.setHours(departureHour, 0, 0, 0);
          
          const arrival = new Date(departure);
          arrival.setHours(departure.getHours() + 3, 0, 0, 0); // 3 hour journey
          
          const busType = busTypes[busIndex % busTypes.length];
          const operator = operators[busIndex % operators.length];
          
          const bus = {
            id: `BUS-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            name: `${operator} ${busType}`,
            from: route.from,
            to: route.to,
            departure: departure,
            arrival: arrival,
            fare: 400 + (busIndex * 100), // 400, 500, 600, 700, 800
            totalSeats: 40,
            availableSeats: 40,
            type: busType,
            operator: operator,
            busNumber: `${route.from.substr(0,2).toUpperCase()}${Math.floor(Math.random() * 9000) + 1000}`,
            seatLayout: '2+2',
            rating: 3.5 + (Math.random() * 1.5), // 3.5 to 5.0
            amenities: ['AC', 'WiFi', 'Charging Point', 'Water Bottle'],
            bookedSeats: [],
            heldSeats: [],
            status: 'On Time'
          };
          
          await Bus.create(bus);
          totalCreated++;
        }
      }
    }
    
    console.log(`\n✅ Created ${totalCreated} buses for next 5 days`);
    
    // Verify by checking each day
    for (let day = 0; day < 5; day++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() + day);
      
      const startDate = new Date(checkDate);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(checkDate);
      endDate.setHours(23, 59, 59, 999);
      
      const dayBuses = await Bus.find({
        departure: { $gte: startDate, $lte: endDate }
      });
      
      console.log(`${checkDate.toLocaleDateString('en-IN')}: ${dayBuses.length} buses`);
    }
    
    console.log('\n🎯 SYSTEM READY FOR NEXT 5 DAYS!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

fixNext5Days();