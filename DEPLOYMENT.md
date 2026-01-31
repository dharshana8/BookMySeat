# Deployment Guide

## Current Issues
1. **Local changes don't auto-reflect on Netlify** - Need to push to GitHub
2. **Admin panel not working on Netlify** - Backend URL configuration issue
3. **Saved accounts not working** - Database connection issue

## Steps to Fix

### 1. Deploy Backend First
Your backend needs to be deployed to a service like:
- **Heroku** (recommended)
- **Railway**
- **Render**

### 2. Update Environment Variables

#### Client (.env)
```
VITE_API_URL=http://localhost:5000
VITE_API_URL_PROD=https://your-backend-url.herokuapp.com
```

#### Netlify Environment Variables
In Netlify dashboard → Site settings → Environment variables:
```
VITE_API_URL_PROD=https://your-backend-url.herokuapp.com
```

### 3. Backend Deployment (Heroku Example)

1. Create `Procfile` in server folder:
```
web: node index.js
```

2. Deploy to Heroku:
```bash
cd server
git init
heroku create your-app-name
git add .
git commit -m "Deploy backend"
git push heroku main
```

3. Set Heroku environment variables:
```bash
heroku config:set MONGO_URI="your-mongodb-connection-string"
heroku config:set JWT_SECRET="your-jwt-secret"
```

### 4. Update Client Configuration
Replace `your-backend-url.herokuapp.com` with actual Heroku URL

### 5. Redeploy to Netlify
Push changes to GitHub - Netlify will auto-deploy

## Quick Fix for Testing
If you want to test with current setup:
1. Use same MongoDB Atlas database for both local and production
2. Deploy backend to Heroku
3. Update client environment variables
4. Push to GitHub

## Account Issues
The accounts created locally are in the same MongoDB Atlas database, so they should work on production once the backend URL is correctly configured.