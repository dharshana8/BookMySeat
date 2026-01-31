# 🚀 QUICK DEPLOYMENT STEPS

## 1. First - Whitelist IP in Atlas
1. Go to MongoDB Atlas Dashboard
2. Network Access → Add IP Address → Add Current IP
3. Wait 2-3 minutes

## 2. Deploy Server to Render
1. Go to [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub repo: `bus_tbooking`
4. Settings:
   - **Name**: bookmyseat-server
   - **Root Directory**: server
   - **Build Command**: npm install
   - **Start Command**: npm start
   - **Environment Variables**:
     ```
     MONGO_URI=mongodb+srv://dharshanas2024csbs_db_user:dharshana@cluster0.faq1ant.mongodb.net/bus_tbooking?retryWrites=true&w=majority&appName=Cluster0
     PORT=5000
     JWT_SECRET=bookmyseat-production-secret-2026
     NODE_ENV=production
     ```

## 3. Deploy Client to Netlify
1. Go to [netlify.com](https://netlify.com)
2. New site from Git
3. Connect GitHub repo: `bus_tbooking`
4. Settings:
   - **Base directory**: client
   - **Build command**: npm install && npm run build
   - **Publish directory**: client/dist
   - **Environment Variables**:
     ```
     VITE_API_URL=https://your-render-url.onrender.com
     ```

## 4. After Server Deploys
1. Copy your Render server URL
2. Update Netlify environment variable VITE_API_URL
3. Redeploy Netlify site

## 5. Setup Atlas Data
Once server is live, run: `node setup-atlas.js` from your server

## ✅ Ready!
- **Server**: https://bookmyseat-server.onrender.com
- **Client**: https://bookmyseat.netlify.app
- **Login**: admin@bookmyseat.com / admin123