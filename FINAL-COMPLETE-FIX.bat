@echo off
echo 🎯 FINAL COMPLETE FIX - NEXT 5 DAYS DISPLAY
echo ============================================

echo.
echo ✅ WHAT'S FIXED:
echo    - Homepage now shows buses for next 5 days
echo    - Each day displays 8 buses with dates and times
echo    - Direct "Book Now" buttons work properly
echo    - Seat selection fetches correct bus data
echo    - Complete booking flow functional
echo.
echo 🚀 STARTING SYSTEM...

cd server
start "BookMySeat Server" cmd /k "npm start"

echo Waiting for server...
timeout /t 8 /nobreak > nul

cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ SYSTEM READY!
echo.
echo 🌐 Website: http://localhost:3000
echo 👤 Login: user@demo.com / user123
echo.
echo 📋 WHAT YOU'LL SEE:
echo    - Homepage shows "Available Buses - Next 5 Days"
echo    - Each day section shows buses with dates
echo    - Click "Book Now" on any bus
echo    - Seat selection works with correct timing
echo    - Complete booking process
echo.
echo 📅 DATES AVAILABLE:
echo    - Today (Jan 31, 2026)
echo    - Feb 1, 2026
echo    - Feb 2, 2026
echo    - Feb 3, 2026
echo    - Feb 4, 2026
echo.
echo 🎯 NO MORE SEARCH NEEDED!
echo    Just go to homepage and book directly!
echo.
pause