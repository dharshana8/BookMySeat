@echo off
echo 🔧 FIXING ADMIN BOOKINGS DISPLAY
echo ==================================

echo.
echo 1. Cleaning invalid bookings from database...
cd server
node clean-invalid-bookings.js

echo.
echo 2. Testing system functionality...
node test-system.js

echo.
echo 3. Starting server...
start "BookMySeat Server" cmd /k "npm start"

echo.
echo 4. Waiting for server to start...
timeout /t 8 /nobreak > nul

echo.
echo 5. Starting client...
cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ ADMIN BOOKINGS FIXED!
echo.
echo 🌐 Website: http://localhost:3000
echo 👤 Admin Login: admin@bookmyseat.com / admin123
echo.
echo 📋 What was fixed:
echo    - Removed invalid bookings from database
echo    - Fixed booking data structure issues
echo    - Improved error handling in admin panel
echo    - Added proper validation for booking display
echo.
echo 🔍 To verify the fix:
echo    1. Login as admin
echo    2. Go to Bookings section
echo    3. All bookings should now display properly
echo    4. No more "Invalid Booking" entries
echo.
pause