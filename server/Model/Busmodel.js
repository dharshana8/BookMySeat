import mongoose from 'mongoose';

const checkpointSchema = new mongoose.Schema({ name:String, time:String, type:String });

const busSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  from: String,
  to: String,
  departure: Date,
  arrival: Date,
  fare: Number,
  totalSeats: Number,
  availableSeats: Number,
  type: String,
  rating: Number,
  amenities: [String],
  operator: String,
  busNumber: String,
  seatLayout: String,
  imageUrl: String,
  description: String,
  bookedSeats: [String],
  checkpoints: [checkpointSchema],
  status: String,
  // Reference to the admin user who created the bus
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Bus', busSchema);
