import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: true },
  seats: [String],
  payment: {
    totalAmount: Number,
    discount: Number,
    finalAmount: Number,
    method: String,
    status: String
  },
  status: { type: String, default: 'Confirmed' },
  cancellation: {
    cancelledAt: Date,
    refundPercentage: Number,
    refundAmount: Number
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Booking', bookingSchema);
