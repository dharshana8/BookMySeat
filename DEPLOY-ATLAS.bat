@echo off
echo DEPLOYING TO MONGODB ATLAS
echo ============================

cd server

echo Step 1: Updating .env for Atlas...
powershell -Command "(Get-Content .env) -replace '^# MONGO_URI=mongodb\+srv', 'MONGO_URI=mongodb+srv' -replace '^MONGO_URI=mongodb://localhost', '# MONGO_URI=mongodb://localhost' | Set-Content .env"

echo Step 2: Deploying data to Atlas...
node setup-atlas.js

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ ATLAS CONNECTION FAILED!
    echo.
    echo 📋 PLEASE DO THIS FIRST:
    echo 1. Go to MongoDB Atlas Dashboard
    echo 2. Click "Network Access" 
    echo 3. Click "Add IP Address"
    echo 4. Click "Add Current IP Address"
    echo 5. Click "Confirm"
    echo 6. Wait 2-3 minutes for changes to apply
    echo 7. Run this script again
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ ATLAS DEPLOYMENT SUCCESSFUL!
echo.
echo 🌐 Your MongoDB Atlas now contains:
echo    👥 3 Users (admin, dharsh, demo user)
echo    🚌 540 Buses (Jan 31 - Feb 5, 2026)
echo    🎫 3 Active Coupons
echo.
echo 🔐 Login Credentials:
echo    admin@bookmyseat.com / admin123
echo    dharsh@bookmyseat.com / dharsh123
echo    user@demo.com / user123
echo.
echo 📝 NEXT: Deploy to hosting platforms
echo    Server: Render, Railway, or Heroku
echo    Client: Vercel, Netlify, or GitHub Pages
echo.
pause