import mongoose from 'mongoose';
import Bus from './Model/Busmodel.js';
import { connectDb } from './Db/Db.js';

async function updateBusTimes() {
  try {
    await connectDb();
    
    const timeSlots = ['12:30', '15:00', '18:30', '21:00'];
    const buses = await Bus.find();
    
    for (let bus of buses) {
      const randomSlot = timeSlots[Math.floor(Math.random() * timeSlots.length)];
      const [hours, minutes] = randomSlot.split(':').map(Number);
      
      const newDeparture = new Date(bus.departure);
      newDeparture.setHours(hours, minutes, 0, 0);
      
      const duration = (bus.arrival - bus.departure) / (1000 * 60 * 60);
      const newArrival = new Date(newDeparture.getTime() + (duration * 60 * 60 * 1000));
      
      await Bus.updateOne(
        { _id: bus._id },
        { departure: newDeparture, arrival: newArrival }
      );
    }
    
    console.log(`✅ Updated ${buses.length} buses to depart after 12 PM`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

updateBusTimes();