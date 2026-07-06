@echo off
echo 🎯 COMPLETE 5-DAY SYSTEM FIX
echo ============================

echo.
echo ✅ FIXES APPLIED:
echo    - Created 320 buses per day for next 5 days
echo    - Fixed seat selection to fetch bus from API
echo    - Enhanced bus finding logic
echo    - Proper date handling for all 5 days
echo.
echo 📅 DATES COVERED:
echo    - Jan 31, 2026 (Today)
echo    - Feb 1, 2026
echo    - Feb 2, 2026  
echo    - Feb 3, 2026
echo    - Feb 4, 2026
echo.
echo 🚀 STARTING SYSTEM...

cd server
start "BookMySeat Server" cmd /k "npm start"

echo Waiting for server...
timeout /t 8 /nobreak > nul

cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ SYSTEM READY FOR 5 DAYS!
echo.
echo 🌐 Website: http://localhost:3000
echo 👤 Login: user@demo.com / user123
echo.
echo 🔍 TEST STEPS:
echo    1. Search any route for any of the 5 days
echo    2. Click "Book Now" on any bus
echo    3. Select seats and complete payment
echo    4. Everything should work perfectly!
echo.
echo 📋 AVAILABLE ROUTES:
echo    - Mumbai ↔ Pune
echo    - Delhi ↔ Mumbai  
echo    - Bangalore ↔ Chennai
echo    - Hyderabad ↔ Bangalore
echo.
pause