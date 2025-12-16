# Server

.env variables (copy from .env.example):
- MONGO_URI
- JWT_SECRET
- PORT (optional, default 5000)

Install and run:

```bash
cd server
npm install
npm start
```

This will create demo accounts:
- admin@bookmyseat.com / admin123 (role: admin)
- user@demo.com / user123 (role: user)

API endpoints:
- POST /api/auth/signup
- POST /api/auth/login
- GET /api/buses
- GET /api/buses/:id
- POST /api/buses/:id/book (authenticated)
- POST /api/buses/bookings/:bookingId/cancel (authenticated)
- POST /api/buses (admin)
- PUT /api/buses/:id (admin)
- DELETE /api/buses/:id (admin)
