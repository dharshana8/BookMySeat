# 🚀 BookMySeat Deployment Guide

## Quick Deploy (5 minutes)

### 1. Fix MongoDB Atlas Connection
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Navigate to Network Access
3. Add IP Address: `0.0.0.0/0` (Allow access from anywhere)
4. Save changes

### 2. Deploy Server (Render.com)
1. Go to [Render.com](https://render.com)
2. Connect your GitHub repository
3. Create new Web Service
4. Use these settings:
   - **Build Command**: `cd server && npm install`
   - **Start Command**: `cd server && npm start`
   - **Environment Variables**:
     ```
     NODE_ENV=production
     MONGO_URI=mongodb+srv://dharshanas2024csbs_db_user:dharshana@cluster0.faq1ant.mongodb.net/bus_tbooking?retryWrites=true&w=majority&appName=Cluster0
     JWT_SECRET=prod-secret-key-2024-bookmyseat
     PORT=5000
     ```

### 3. Deploy Client (Netlify)
1. Go to [Netlify](https://netlify.com)
2. Connect your GitHub repository
3. Use these build settings:
   - **Base directory**: `client`
   - **Build command**: `npm run build:prod`
   - **Publish directory**: `client/dist`
4. Add environment variable:
   ```
   VITE_API_URL=https://your-render-app-name.onrender.com/api
   ```

### 4. Update Client Configuration
After server deployment, update `client/.env.production`:
```
VITE_API_URL=https://your-actual-server-url.onrender.com/api
VITE_NODE_ENV=production
```

## Test Deployment
1. Visit your Netlify URL
2. Test login with: `admin@bookmyseat.com` / `admin123`
3. Check bus search functionality
4. Verify booking process

## Default Accounts
- **Admin**: admin@bookmyseat.com / admin123
- **Admin**: dharsh@bookmyseat.com / dharsh123  
- **User**: user@demo.com / user123

## Coupons Available
- SAVE20 (20% off, min ₹200)
- FLAT100 (₹100 off, min ₹500)
- FIRST50 (₹50 off, min ₹300)

## Features Included
✅ 2,160 buses (30 days × 6 routes × 12 buses)
✅ Real-time booking system
✅ Admin dashboard
✅ Coupon system
✅ User authentication
✅ Responsive design

## Troubleshooting
- **Server not connecting**: Check MongoDB Atlas IP whitelist
- **Client API errors**: Verify VITE_API_URL in environment
- **Build failures**: Run `npm install` in both client and server

## Support
For issues, check the server logs in Render dashboard and client build logs in Netlify.