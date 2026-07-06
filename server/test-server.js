import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors({ 
  origin: ['http://localhost:3000', 'http://localhost:5173'], 
  credentials: true
}));
app.use(express.json());

// Mock data
const mockBus = {
  _id: "507f1f77bcf86cd799439011",
  id: "BUS-1769831921333",
  name: "muruga travels",
  from: "Coimbatore",
  to: "Mysore", 
  departure: new Date(),
  arrival: new Date(Date.now() + 2 * 60 * 60 * 1000),
  fare: 400,
  totalSeats: 50,
  availableSeats: 48,
  type: "AC Sleeper",
  operator: "muruga travels",
  busNumber: "TN-01-1234",
  bookedSeats: ["1A", "6A"],
  amenities: ["WiFi", "Charging Point"]
};

app.get('/', (req, res) => res.json({ message: 'Test Server Running' }));

app.get('/api/buses', (req, res) => res.json([mockBus]));

app.post('/api/buses/:id/book', (req, res) => {
  const { seats, payment } = req.body;
  res.json({
    id: "BOOK-" + Date.now(),
    seats,
    payment,
    status: 'Confirmed',
    user: { name: 'Test User', email: 'test@test.com' },
    busDetails: mockBus
  });
});

app.listen(5000, () => {
  console.log('✅ Test server running on port 5000');
  console.log('🚌 Mock bus available: muruga travels');
});