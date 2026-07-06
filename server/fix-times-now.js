import mongoose from 'mongoose';
import Bus from './Model/Busmodel.js';
import { connectDb } from './Db/Db.js';

async function fixBusTimes() {
  try {
    await connectDb();
    
    const timeSlots = ['10:00', '13:30', '16:45', '20:15', '23:30'];
    const today = new Date();
    
    // Delete old buses and create new ones with proper times
    await Bus.deleteMany({});
    
    const routes = [
      { from: 'Mumbai', to: 'Pune', distance: 150, duration: 3.5 },
      { from: 'Delhi', to: 'Agra', distance: 230, duration: 4 },
      { from: 'Bangalore', to: 'Chennai', distance: 350, duration: 6 }
    ];
    
    const operators = [
      { name: 'RedBus Travels', type: 'AC Sleeper', seats: 40, fare: 800 },
      { name: 'Orange Travels', type: 'AC Seater', seats: 50, fare: 400 }
    ];
    
    const buses = [];
    
    for (let day = 0; day < 7; day++) {
      const currentDate = new Date(today);
      currentDate.setDate(today.getDate() + day);
      
      routes.forEach(route => {
        operators.forEach(operator => {
          timeSlots.forEach(timeSlot => {
            const [hours, minutes] = timeSlot.split(':').map(Number);
            const departureDateTime = new Date(currentDate);
            departureDateTime.setHours(hours, minutes, 0, 0);
            
            const arrivalDateTime = new Date(departureDateTime.getTime() + (route.duration * 60 * 60 * 1000));
            
            buses.push({
              name: `${operator.name} ${operator.type}`,
              from: route.from,
              to: route.to,
              departure: departureDateTime,
              arrival: arrivalDateTime,
              fare: operator.fare,
              totalSeats: operator.seats,
              availableSeats: operator.seats,
              type: operator.type,
              rating: 4.2,
              operator: operator.name,
              busNumber: `${operator.name.substring(0, 2).toUpperCase()}-${Math.floor(Math.random() * 9000) + 1000}`,
              amenities: ['WiFi', 'Charging Point'],
              bookedSeats: [],
              status: 'Active'
            });
          });
        });
      });
    }
    
    await Bus.insertMany(buses);
    console.log(`✅ Created ${buses.length} buses with times: 10:00, 13:30, 16:45, 20:15, 23:30`);
    console.log('🎯 You can now book buses departing after 9:15 AM!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixBusTimes();