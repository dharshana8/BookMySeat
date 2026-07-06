@echo off
echo 🚀 FIXING BUS SEAT SELECTION ISSUE
echo =====================================

echo.
echo 1. Checking MongoDB status...
sc query MongoDB | findstr "RUNNING" >nul
if %errorlevel%==0 (
    echo ✅ MongoDB is running
) else (
    echo ❌ MongoDB is not running. Starting MongoDB...
    net start MongoDB
)

echo.
echo 2. Testing database connection...
cd server
node test-system.js

echo.
echo 3. Starting server in background...
start "BookMySeat Server" cmd /k "npm start"

echo.
echo 4. Waiting for server to start...
timeout /t 10 /nobreak > nul

echo.
echo 5. Starting client...
cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ SYSTEM READY!
echo.
echo 🌐 Website: http://localhost:3000
echo 🔧 Server: http://localhost:5000
echo.
echo 👤 Test Accounts:
echo    - Admin: admin@bookmyseat.com / admin123
echo    - User: user@demo.com / user123
echo.
echo 📝 To test bus seat selection:
echo    1. Login as admin
echo    2. Add a new bus
echo    3. Search for the bus
echo    4. Click "Book Now"
echo    5. Select seats and book
echo.
echo 🔧 If seat selection still doesn't work:
echo    - Check browser console for errors
echo    - Ensure bus has all required fields
echo    - Try refreshing the page
echo.
pause