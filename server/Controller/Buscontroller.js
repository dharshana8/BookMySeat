import Bus from '../Model/Busmodel.js';
import Booking from '../Model/Bookingmodel.js';
import User from '../Model/Usermodel.js';

export async function listBuses(req, res) {
  try {
    const { from, to, date, type, minFare, maxFare } = req.query;
    const q = {};
    // Only include buses that have been created by an admin (createdBy exists)
    q.createdBy = { $exists: true };
    // sanitize and use safe regex matching for from/to
    function escapeRegExp(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    if (from) q.from = new RegExp(escapeRegExp(String(from)), 'i');
    if (to) q.to = new RegExp(escapeRegExp(String(to)), 'i');
    if (type) q.type = type;
    if (minFare || maxFare) q.fare = {};
    if (minFare) q.fare.$gte = Number(minFare);
    if (maxFare) q.fare.$lte = Number(maxFare);
    let buses = await Bus.find(q).sort({ departure: 1 }).lean();
    // Buses are available every day, so no date filtering
    return res.json(buses);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function getBus(req, res) {
  try {
    const busId = String(req.params.id).trim();
    if (!busId || busId.length > 50) {
      return res.status(400).json({ message: 'Invalid bus ID' });
    }
    const bus = await Bus.findOne({ id: busId });
    if (!bus) return res.status(404).json({ message: 'Bus not found' });
    return res.json(bus);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function createBus(req, res) {
  try {
    const payload = req.body || {};
    // whitelist allowed fields to avoid mass-assignment
    const allowed = ['id','name','from','to','departure','arrival','fare','totalSeats','availableSeats','type','rating','amenities','operator','busNumber','seatLayout','imageUrl','description','status','bookedSeats','checkpoints'];
    const data = {};
    for(const k of allowed) if(payload[k] !== undefined) data[k] = payload[k];
    if (!data.id) data.id = 'BUS-' + Date.now();
    // record admin user who created this bus
    if (req.user && req.user._id) data.createdBy = req.user._id;
    const bus = await Bus.create(data);
    return res.status(201).json(bus);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function editBus(req, res) {
  try {
    const busId = String(req.params.id).trim();
    if (!busId || busId.length > 50) {
      return res.status(400).json({ message: 'Invalid bus ID' });
    }
    // only allow certain fields to be updated
    const payload = req.body || {};
    const allowed = ['name','from','to','departure','arrival','fare','totalSeats','availableSeats','type','rating','amenities','operator','busNumber','seatLayout','imageUrl','description','status','bookedSeats','checkpoints'];
    const patch = {};
    for(const k of allowed) if(payload[k] !== undefined) patch[k] = payload[k];
    const bus = await Bus.findOneAndUpdate({ id: busId }, patch, { new: true });
    if (!bus) return res.status(404).json({ message: 'Bus not found' });
    return res.json(bus);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function deleteBus(req, res) {
  try {
    const busId = String(req.params.id).trim();
    if (!busId || busId.length > 50) {
      return res.status(400).json({ message: 'Invalid bus ID' });
    }
    const bus = await Bus.findOneAndDelete({ id: busId });
    if (!bus) return res.status(404).json({ message: 'Bus not found' });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function bookSeats(req, res) {
  try {
    // Log incoming booking request for debugging
    console.log('bookSeats: incoming', { authHeader: req.headers.authorization, userId: req.user?._id?.toString?.(), busId: req.params.id, body: req.body });

    if(!req.user) {
      console.warn('bookSeats: no req.user set by auth middleware');
      return res.status(401).json({ message: 'Unauthorized' });
    }

    let { seats, payment } = req.body || {};
    seats = Array.isArray(seats) ? seats.map(s => String(s).trim()).filter(Boolean) : [];
    payment = payment || {};
    // sanitize payment fields - only accept numeric fields we care about
    payment = {
      totalAmount: Number(payment.totalAmount) || 0,
      discount: Number(payment.discount) || 0,
      finalAmount: Number(payment.finalAmount) || 0,
      method: String(payment.method || 'Online'),
      status: String(payment.status || 'Completed')
    };
    console.log('bookSeats: parsed payload', { seatsType: Array.isArray(seats) ? 'array' : typeof seats, seatsSample: seats.slice(0,5), payment });
    if (!Array.isArray(seats) || seats.length === 0) return res.status(400).json({ message: 'No seats provided' });

    const busId = String(req.params.id).trim();
    if (!busId || busId.length > 50) {
      return res.status(400).json({ message: 'Invalid bus ID' });
    }
    const bus = await Bus.findOne({ id: busId });
    if (!bus) {
      console.warn('bookSeats: bus not found for id', req.params.id);
      return res.status(404).json({ message: 'Bus not found' });
    }

    // check seats availability
    for (const s of seats) {
      if (bus.bookedSeats && bus.bookedSeats.includes(s)) return res.status(400).json({ message: `Seat ${s} already booked` });
    }

    bus.bookedSeats = [...(bus.bookedSeats || []), ...seats];
    bus.availableSeats = Math.max(0, (bus.availableSeats || bus.totalSeats || 0) - seats.length);
    await bus.save();

    try {
      let booking = await Booking.create({ user: req.user._id, bus: bus._id, seats, payment });
      // populate the created document in separate awaits (chaining populate on a document returns a Promise)
      await booking.populate('user', '-password');
      await booking.populate('bus');
      const out = booking.toObject();
      out.id = booking._id;
      // include busDetails for client compatibility
      out.busDetails = out.bus;
      console.log('bookSeats: booking created', { bookingId: booking._id.toString(), user: req.user._id.toString(), bus: bus.id });
      return res.status(201).json(out);
    } catch (bErr) {
      console.error('bookSeats: booking creation failed:', bErr.stack || bErr);
      // try to revert seat changes we did on the bus
      try {
        bus.bookedSeats = (bus.bookedSeats || []).filter(s => !seats.includes(s));
        bus.availableSeats = Math.min(bus.totalSeats || 0, (bus.availableSeats || 0) + seats.length);
        await bus.save();
        console.log('bookSeats: reverted bus seat updates after booking failure');
      } catch (revertErr) {
        console.error('bookSeats: failed to revert bus changes:', revertErr.stack || revertErr);
      }
      return res.status(500).json({ message: 'Booking failed', error: bErr.message });
    }
  } catch (err) {
    console.error('bookSeats failed:', err.stack || err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}

export async function getBookingsForUser(req, res) {
  try {
    const userId = req.user._id;
    const bookings = await Booking.find({ user: userId }).populate('bus').populate('user', '-password').lean();
    // map to include id field and busDetails for client compatibility
    const out = bookings.map(b => ({ ...b, id: b._id, busDetails: b.bus }));
    return res.json(out);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

export async function getAllBookings(req, res) {
  try {
    const bookings = await Booking.find().populate('bus').populate('user', '-password').lean();
    const out = bookings.map(b => ({ ...b, id: b._id, busDetails: b.bus }));
    return res.json(out);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
}

// Admin-only: delete all buses and all bookings
export async function adminClearAll(req, res) {
  try {
    // remove all bookings
    const bookingsResult = await Booking.deleteMany({});
    // remove all buses
    const busesResult = await Bus.deleteMany({});
    console.log(`adminClearAll: removed ${busesResult.deletedCount} buses and ${bookingsResult.deletedCount} bookings`);
    return res.json({ message: 'Cleared buses and bookings', busesDeleted: busesResult.deletedCount, bookingsDeleted: bookingsResult.deletedCount });
  } catch (err) {
    console.error('adminClearAll failed:', err);
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
}
