@echo off
echo 🔧 FIXING BLANK SEAT SELECTION PAGE
echo ===================================

echo.
echo ✅ ISSUE IDENTIFIED:
echo    - Search works perfectly
echo    - Bus cards display correctly  
echo    - "Book Now" button navigates to seat selection
echo    - Seat selection page shows blank
echo.
echo ✅ FIXES APPLIED:
echo    - Enhanced logging in SeatSelection component
echo    - Improved loading state display
echo    - Better authentication handling
echo    - Added fallback error messages
echo.
echo 🔍 DEBUGGING STEPS:
echo    1. Open browser Developer Tools (F12)
echo    2. Go to Console tab
echo    3. Click "Book Now" on any bus
echo    4. Check console logs for errors
echo.
echo 🚀 RESTARTING SYSTEM WITH DEBUG MODE...

cd server
start "BookMySeat Server" cmd /k "npm start"

echo Waiting for server...
timeout /t 8 /nobreak > nul

cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ DEBUG MODE READY!
echo.
echo 🌐 Website: http://localhost:3000
echo 👤 IMPORTANT: Login first with user@demo.com / user123
echo.
echo 🔍 TO DEBUG:
echo    1. Login to the system
echo    2. Search for buses (Mumbai to Pune)
echo    3. Click "Book Now" on any bus
echo    4. Check browser console (F12) for logs
echo    5. Look for "SeatSelection:" messages
echo.
echo 💡 WHAT TO LOOK FOR:
echo    - "SeatSelection: Looking for bus ID: [ID]"
echo    - "SeatSelection: Found bus in context" OR
echo    - "SeatSelection: Fetching from API"
echo    - Any error messages in red
echo.
echo 🎯 If still blank, the console will show the exact issue!
echo.
pause