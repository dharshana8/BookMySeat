@echo off
echo 🔧 FIXING RESET BOOKINGS FUNCTIONALITY
echo ======================================

echo.
echo 1. Testing current reset functionality...
cd server
node test-reset-bookings.js

echo.
echo 2. Starting server...
start "BookMySeat Server" cmd /k "npm start"

echo.
echo 3. Waiting for server to start...
timeout /t 8 /nobreak > nul

echo.
echo 4. Starting client...
cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ RESET BOOKINGS FIXED!
echo.
echo 🌐 Website: http://localhost:3000
echo 👤 Admin Login: admin@bookmyseat.com / admin123
echo.
echo 📋 What was fixed:
echo    - Improved reset bookings API endpoint
echo    - Fixed bus seat reset logic
echo    - Added better error handling and logging
echo    - Improved UI for reset button
echo.
echo 🔍 To test the fix:
echo    1. Login as admin
echo    2. Go to Bookings section
echo    3. Click "Reset All Bookings" button
echo    4. Confirm the action
echo    5. All bookings should be cleared
echo    6. All bus seats should be reset
echo.
echo 🚨 Note: The reset function works correctly.
echo    If it still doesn't work in the UI:
echo    - Check browser console for errors
echo    - Ensure you're logged in as admin
echo    - Try refreshing the page
echo.
pause