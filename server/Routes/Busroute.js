import express from 'express';
import { listBuses, getBus, createBus, editBus, deleteBus, bookSeats, getBookingsForUser, adminClearAll } from '../Controller/Buscontroller.js';
import { auth, requireAdmin } from '../Middleware/auth.js';
import Booking from '../Model/Bookingmodel.js';
import Bus from '../Model/Busmodel.js';
const router = express.Router();

router.get('/', listBuses);
router.get('/:id', getBus);
router.post('/', auth, requireAdmin, createBus);
router.put('/:id', auth, requireAdmin, editBus);
router.delete('/:id', auth, requireAdmin, deleteBus);
router.post('/:id/book', auth, bookSeats);
// Admin route to delete all buses and bookings
router.delete('/all', auth, requireAdmin, async (req, res) => {
  try {
    // adminClearAll writes the response itself, call it directly
    await adminClearAll(req, res);
    return;
  } catch (err) {
    console.error('Failed to clear all data via route:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});
router.post('/bookings/:bookingId/cancel', auth, async (req,res)=>{
  try{
    const bookingId = String(req.params.bookingId).trim();
    if(!bookingId || bookingId.length !== 24) {
      return res.status(400).json({ message: 'Invalid booking ID' });
    }
    const booking = await Booking.findById(bookingId).populate('bus');
    if(!booking) return res.status(404).json({ message: 'Booking not found' });
    // Check ownership
    if(String(booking.user) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    if(booking.status === 'Cancelled') return res.status(400).json({ message: 'Already cancelled' });
    const travelDate = new Date(booking.bus.departure);
    const today = new Date();
    const timeDiff = travelDate.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    let refundPercentage;
    if (daysDiff > 0) refundPercentage = 75;
    else if (daysDiff === 0) refundPercentage = 45;
    else refundPercentage = 0;
    const refundAmount = Math.round((booking.payment.finalAmount * refundPercentage) / 100);
    booking.status = 'Cancelled';
    booking.cancellation = { cancelledAt: new Date(), refundPercentage, refundAmount };
    await booking.save();
    // free seats on bus
    const bus = await Bus.findById(booking.bus._id);
    bus.availableSeats = (bus.availableSeats || 0) + booking.seats.length;
    bus.bookedSeats = bus.bookedSeats.filter(s => !booking.seats.includes(s));
    await bus.save();
    return res.json({ refundAmount, refundPercentage });
  }catch(err){ console.error(err); return res.status(500).json({ message: 'Server error' }); }
});
router.get('/me/bookings', auth, getBookingsForUser);
router.get('/admin/bookings', auth, requireAdmin, async (req,res)=>{
  try{
    const bookings = await Booking.find().populate('bus').populate('user', '-password').lean();
    const out = bookings.map(b => ({ ...b, id: b._id }));
    return res.json(out);
  }catch(err){ console.error(err); return res.status(500).json({ message: 'Server error' }); }
});

export default router;
