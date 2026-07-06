# BookMySeat - Bus Booking System

## Project Overview
BookMySeat is a full-stack MERN (MongoDB, Express, React, Node.js) bus booking web application. Users can search for buses, select seats, apply coupons, and book tickets. Admins can manage buses, view bookings, and handle coupons.

---

## Tech Stack
- **Frontend**: React.js, Vite, React Router, Axios, CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT (JSON Web Token)
- **Password Security**: bcryptjs

---

## Project Structure
```
bus_tbooking/
├── client/                  # React Frontend
│   ├── src/
│   │   ├── Components/      # Reusable components (Header, Footer, BusCard, etc.)
│   │   ├── Pages/           # Page components (Home, Search, Booking, Admin, etc.)
│   │   ├── context/         # React Context (Auth, Bus, Coupon)
│   │   ├── utils/           # Utility functions
│   │   └── App.jsx          # Main app with routes
│   ├── .env                 # Frontend environment variables
│   └── package.json
│
├── server/                  # Node.js Backend
│   ├── Controller/          # Business logic (Auth, Bus, Contact)
│   ├── Model/               # MongoDB models (User, Bus, Booking, Coupon)
│   ├── Routes/              # API routes
│   ├── Middleware/          # JWT auth middleware
│   ├── Db/                  # MongoDB connection
│   ├── .env                 # Backend environment variables
│   └── index.js             # Server entry point
│
└── README.md
```

---

## Features

### User Features
- Register and Login with JWT authentication
- Search buses by source, destination, and date
- View available seats in real-time
- Select multiple seats (up to 6)
- Apply discount coupons
- Complete booking with payment summary
- Download ticket as HTML file
- View booking history in My Account
- Cancel booking with refund calculation
- Contact support

### Admin Features
- Admin dashboard with statistics
- Add, Edit, Delete buses
- View all bookings
- Manage coupons (Create, Activate, Deactivate)
- Mark bus delays with reason
- Clear all bookings

---

## Getting Started

### Prerequisites
- Node.js (v18 or above)
- MongoDB Atlas account
- Git

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd bus_tbooking
```

### 2. Setup MongoDB Atlas
1. Go to https://cloud.mongodb.com
2. Create a free cluster
3. Go to **Security → Network Access**
4. Add IP Address: `0.0.0.0/0`
5. Go to **Security → Database Access**
6. Create a database user with username and password
7. Copy the connection string

### 3. Setup Server
```bash
cd server
npm install
```

Create `.env` file in server folder:
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/bus_tbooking
PORT=5000
JWT_SECRET=your-secret-key
```

Start the server:
```bash
npm start
```

### 4. Setup Client
```bash
cd client
npm install
npm run dev
```

Open browser at: **http://localhost:5173**

---

## Default Accounts
| Role  | Email                      | Password   |
|-------|----------------------------|------------|
| Admin | admin@bookmyseat.com       | admin123   |
| Admin | dharsh@bookmyseat.com      | dharsh123  |
| User  | user@demo.com              | user123    |

---

## Available Coupons
| Code    | Discount       | Minimum Amount |
|---------|----------------|----------------|
| SAVE20  | 20% off        | ₹200           |
| FLAT100 | ₹100 off       | ₹500           |
| FIRST50 | ₹50 off        | ₹300           |

---

## API Endpoints

### Auth
| Method | Endpoint            | Description        |
|--------|---------------------|--------------------|
| POST   | /api/auth/register  | Register new user  |
| POST   | /api/auth/login     | Login user         |

### Buses
| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| GET    | /api/buses            | Get all buses         |
| GET    | /api/buses/:id        | Get single bus        |
| POST   | /api/buses            | Add new bus (admin)   |
| PUT    | /api/buses/:id        | Edit bus (admin)      |
| DELETE | /api/buses/:id        | Delete bus (admin)    |
| POST   | /api/buses/:id/book   | Book seats            |

### Bookings
| Method | Endpoint                        | Description             |
|--------|---------------------------------|-------------------------|
| GET    | /api/buses/me/bookings          | Get user bookings       |
| GET    | /api/buses/admin/bookings       | Get all bookings(admin) |
| POST   | /api/buses/bookings/:id/cancel  | Cancel booking          |

### Coupons
| Method | Endpoint         | Description          |
|--------|------------------|----------------------|
| GET    | /api/coupons     | Get all coupons      |
| POST   | /api/coupons     | Create coupon(admin) |
| DELETE | /api/coupons/:id | Delete coupon(admin) |

---

## Environment Variables

### Server (.env)
```
MONGO_URI=mongodb+srv://...
PORT=5000
JWT_SECRET=your-secret-key
NODE_ENV=development
```

### Client (.env)
```
VITE_API_URL=http://localhost:5000
```

---

## Deployment

### Server - Render.com
- Build Command: `cd server && npm install`
- Start Command: `cd server && npm start`
- Add all environment variables in Render dashboard

### Client - Netlify
- Build Command: `npm run build:prod`
- Publish Directory: `dist`
- Add `VITE_API_URL=https://your-server.onrender.com` in environment variables

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Server not connecting | Whitelist IP 0.0.0.0/0 in MongoDB Atlas Network Access |
| 401 Unauthorized | Login again, token may have expired |
| Bus not found | Refresh the page and try again |
| Port already in use | Kill existing process: `taskkill /f /im node.exe` |
| Client not loading | Make sure server is running on port 5000 first |

---

## Author
Developed by **Dharshana S** as part of MERN Stack Internship Project.
