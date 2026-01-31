@echo off
echo 🚀 STARTING PERMANENT BUS BOOKING SYSTEM
echo ========================================

echo 📂 Checking MongoDB data directory...
if not exist "C:\data\db" (
    echo Creating MongoDB data directory...
    mkdir "C:\data\db"
)

echo 🔄 Starting MongoDB (will run in background)...
start /min "MongoDB" mongod --dbpath "C:\data\db"
timeout /t 5 /nobreak > nul

echo 💾 Ensuring permanent data exists...
cd server
node ensure-permanent-data.js

echo 🖥️ Starting server...
start "Server" cmd /k "npm start"
timeout /t 3 /nobreak > nul

echo 🌐 Starting client...
cd ..\client
start "Client" cmd /k "npm run dev"

echo.
echo ✅ SYSTEM READY WITH PERMANENT DATA!
echo 🌐 Website: http://localhost:3000
echo 🔧 API: http://localhost:5000
echo.
echo 👤 Login accounts:
echo admin@bookmyseat.com / admin123
echo user@demo.com / user123
echo.
echo 💡 Your data will now persist between restarts!
echo 📊 All buses, bookings, and coupons are permanently stored.
echo.
pause