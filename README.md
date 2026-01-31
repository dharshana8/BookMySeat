# BookMySeat - Bus Booking System

## Quick Start

### 1. Start MongoDB
Make sure MongoDB is running on your system:
```bash
mongod
```

### 2. Start Server
```bash
cd server
npm install
npm start
```
Or double-click `start.bat` in the server folder.

### 3. Start Client
```bash
cd client
npm install
npm run dev
```

## Default Accounts
- **Admin**: dharsh@bookmyseat.com / dharsh123
- **Admin**: admin@bookmyseat.com / admin123  
- **User**: user@demo.com / user123

## Features
- ✅ 2,920 default buses (365 days × 8 routes)
- ✅ Real-time booking system
- ✅ Ticket download & tracking
- ✅ Cancellation with refund
- ✅ Admin dashboard
- ✅ Coupon management
- ✅ Complete CRUD operations

## Troubleshooting
If you see "Unable to connect to server":
1. Make sure MongoDB is running
2. Start the server first (port 5000)
3. Then start the client (port 3000)
4. Check if ports 3000 and 5000 are available