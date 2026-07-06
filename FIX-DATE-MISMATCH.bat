@echo off
echo 🔧 FIXING DATE MISMATCH IN SEAT SELECTION
echo ==========================================

echo.
echo 1. Checking date-specific bus availability...
cd server
node check-date-search.js

echo.
echo 2. Starting server with debug logging...
start "BookMySeat Server" cmd /k "npm start"

echo.
echo 3. Waiting for server to start...
timeout /t 8 /nobreak > nul

echo.
echo 4. Starting client...
cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ DEBUG MODE ENABLED!
echo.
echo 🌐 Website: http://localhost:3000
echo.
echo 🔍 To debug the date issue:
echo    1. Open browser Developer Tools (F12)
echo    2. Go to Console tab
echo    3. Search for buses on Feb 1, 2026
echo    4. Click "Book Now" on any bus
echo    5. Check console logs for bus details
echo.
echo 📋 What to look for:
echo    - Bus ID being passed to seat selection
echo    - Actual bus date vs expected date
echo    - Any routing or ID mismatch issues
echo.
echo 💡 Quick fix:
echo    - Make sure you're clicking on Feb 1 buses, not Jan 31
echo    - Check the search results date carefully
echo    - If still wrong, check console for errors
echo.
pause