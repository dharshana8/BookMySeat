import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors({ 
  origin: ['http://localhost:3000', 'http://localhost:5173'], 
  credentials: true
}));
app.use(express.json());

// Mock user for auth
const mockUser = {
  _id: "user123",
  name: "Test User",
  email: "test@test.com",
  role: "user"
};

// Mock buses
const buses = [
  {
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
    amenities: ["WiFi", "Charging Point"],
    rating: 4.0
  }
];

// Mock coupons
const coupons = [
  { code: "SAVE20", discount: 20, type: "percentage", minAmount: 200 },
  { code: "FLAT100", discount: 100, type: "fixed", minAmount: 500 },
  { code: "FIRST50", discount: 50, type: "fixed", minAmount: 300 }
];

app.get('/', (req, res) => res.json({ message: 'BookMySeat Test Server Running' }));

app.get('/api/buses', (req, res) => res.json(buses));

app.get('/api/coupons', (req, res) => res.json(coupons));

app.post('/api/auth/login', (req, res) => {
  res.json({ 
    user: mockUser, 
    token: "mock-token-123" 
  });
});

app.post('/api/buses/:id/book', (req, res) => {
  const { seats, payment } = req.body;
  res.json({
    id: "BOOK-" + Date.now(),
    seats,
    payment,
    status: 'Confirmed',
    user: mockUser,
    busDetails: buses[0],
    createdAt: new Date()
  });
});

app.listen(5000, () => {
  console.log('✅ BookMySeat Test Server running on port 5000');
  console.log('🚌 Ready for booking tests');
});