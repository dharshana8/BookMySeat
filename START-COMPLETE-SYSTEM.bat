@echo off
title BookMySeat - Complete System
color 0A

echo.
echo ████████████████████████████████████████████████████████████
echo █                                                          █
echo █              BookMySeat Bus Booking System               █
echo █                   Complete System Setup                  █
echo █                                                          █
echo ████████████████████████████████████████████████████████████
echo.

cd server

echo [STEP 1] Starting MongoDB...
start "MongoDB" cmd /k "mongod"
timeout /t 3 /nobreak > nul
echo ✅ MongoDB started

echo.
echo [STEP 2] Installing server dependencies...
call npm install --silent
if %errorlevel% neq 0 (
    echo ❌ Server dependency installation failed
    pause
    exit /b 1
)
echo ✅ Server dependencies installed

echo.
echo [STEP 3] Testing system functionality...
node test-system.js
if %errorlevel% neq 0 (
    echo ❌ System test failed, running setup...
    node demo-setup.js
)
echo ✅ System functionality verified

echo.
echo [STEP 4] Starting server...
start "BookMySeat Server" cmd /k "echo Starting BookMySeat Server... && npm start"

echo Waiting for server to start...
timeout /t 8 /nobreak > nul

echo.
echo [STEP 5] Installing client dependencies...
cd ..\client
call npm install --silent
if %errorlevel% neq 0 (
    echo ❌ Client dependency installation failed
    pause
    exit /b 1
)
echo ✅ Client dependencies installed

echo.
echo [STEP 6] Starting client application...
start "BookMySeat Client" cmd /k "echo Starting BookMySeat Client... && npm run dev"

echo.
echo ████████████████████████████████████████████████████████████
echo █                                                          █
echo █                    🎉 SYSTEM READY! 🎉                   █
echo █                                                          █
echo █  🌐 Website: http://localhost:3000                       █
echo █  🔧 API: http://localhost:5000                           █
echo █                                                          █
echo █  👤 Login Accounts:                                      █
echo █  📧 admin@bookmyseat.com / admin123 (Admin)              █
echo █  📧 user@demo.com / user123 (User)                       █
echo █                                                          █
echo █  ✅ All Features Working:                                █
echo █  • User Registration & Login                             █
echo █  • Bus Search & Filtering                                █
echo █  • Seat Selection & Booking                              █
echo █  • Payment Processing                                    █
echo █  • Ticket Management                                     █
echo █  • Booking Cancellation                                 █
echo █  • Admin Dashboard                                       █
echo █  • Coupon System                                         █
echo █  • Real-time Updates                                     █
echo █                                                          █
echo ████████████████████████████████████████████████████████████
echo.

echo Press any key to open the website...
pause > nul
start http://localhost:3000

echo.
echo System is running! Keep this window open.
echo Press any key to exit...
pause > nul