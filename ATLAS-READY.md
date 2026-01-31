# MongoDB Atlas Deployment Guide

## ✅ ATLAS DATA READY!

Your Atlas-ready data has been prepared with:
- **540 buses** for 6 days (Jan 31 - Feb 5, 2026)
- **90 buses per day** across 5 routes
- **3 users** (2 admins, 1 regular user)
- **3 active coupons**

## 📅 Bus Schedule
- **Jan 31, 2026**: 90 buses ✅
- **Feb 1, 2026**: 90 buses ✅
- **Feb 2, 2026**: 90 buses ✅
- **Feb 3, 2026**: 90 buses ✅
- **Feb 4, 2026**: 90 buses ✅
- **Feb 5, 2026**: 90 buses ✅

## 🚀 Deploy to Atlas

### Step 1: Whitelist Your IP
1. Go to MongoDB Atlas Dashboard
2. Navigate to Network Access
3. Click "Add IP Address"
4. Add your current IP or use 0.0.0.0/0 for all IPs (development only)

### Step 2: Update Connection String
In `server/.env`, uncomment the Atlas URI:
```
MONGO_URI=mongodb+srv://dharshanas2024csbs_db_user:dharshana@cluster0.faq1ant.mongodb.net/bus_tbooking?retryWrites=true&w=majority&appName=Cluster0
```

### Step 3: Deploy Data
Run: `node setup-atlas.js`

## 🔐 Login Credentials
- **Admin**: admin@bookmyseat.com / admin123
- **Admin**: dharsh@bookmyseat.com / dharsh123
- **User**: user@demo.com / user123

## 🎟️ Coupon Codes
- **SAVE20**: 20% off (min ₹500)
- **FLAT100**: ₹100 off (min ₹800)
- **FIRST50**: ₹50 off (min ₹300)

## 🌐 Production Deployment
1. Update both `server/.env` and `client/.env` with Atlas URI
2. Deploy server to Render/Heroku/Railway
3. Deploy client to Vercel/Netlify
4. Update API endpoints in client

## ✅ Features Working
- ✅ User registration & login
- ✅ Bus search (Jan 31 + 5 days)
- ✅ Seat selection & booking
- ✅ Payment processing
- ✅ Coupon system
- ✅ Admin dashboard
- ✅ Booking management

Your system is ready for production! 🚀