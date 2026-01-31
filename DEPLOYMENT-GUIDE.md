# 🚀 DEPLOYMENT GUIDE

## Step 1: Deploy Database to Atlas
```bash
# Run this to deploy data to MongoDB Atlas
DEPLOY-ATLAS.bat
```

## Step 2: Deploy Server (Choose One)

### Option A: Render (Recommended)
1. Go to [render.com](https://render.com)
2. Connect your GitHub repository
3. Create new Web Service
4. Settings:
   - **Build Command**: `cd server && npm install`
   - **Start Command**: `cd server && npm start`
   - **Environment Variables**:
     ```
     MONGO_URI=mongodb+srv://dharshanas2024csbs_db_user:dharshana@cluster0.faq1ant.mongodb.net/bus_tbooking?retryWrites=true&w=majority&appName=Cluster0
     PORT=5000
     JWT_SECRET=your-super-secret-key
     NODE_ENV=production
     ```

### Option B: Railway
1. Go to [railway.app](https://railway.app)
2. Deploy from GitHub
3. Add environment variables from `.env.production`

## Step 3: Deploy Client (Choose One)

### Option A: Vercel (Recommended)
1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Settings:
   - **Framework**: Vite
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Environment Variables**:
     ```
     VITE_API_URL=https://your-server-url.onrender.com
     ```

### Option B: Netlify
1. Go to [netlify.com](https://netlify.com)
2. Deploy from GitHub
3. Build settings:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/dist`

## Step 4: Update API URLs
After server deployment, update client/.env.production with your server URL.

## 🔐 Login Credentials
- **Admin**: admin@bookmyseat.com / admin123
- **Admin**: dharsh@bookmyseat.com / dharsh123
- **User**: user@demo.com / user123

## 🎫 Coupon Codes
- **SAVE20**: 20% off (min ₹500)
- **FLAT100**: ₹100 off (min ₹800)
- **FIRST50**: ₹50 off (min ₹300)

## 📅 Available Dates
- Jan 31, 2026 - Feb 5, 2026 (6 days)
- 90 buses per day
- 540 total buses

## ✅ Features
- User registration & login
- Bus search & booking
- Payment processing
- Coupon system
- Admin dashboard
- Booking management

Your app is ready for production! 🌟