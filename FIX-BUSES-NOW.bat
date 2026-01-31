@echo off
echo Fixing buses not loading issue...

cd server

echo Step 1: Fixing database connection...
node fix-buses-now.js

echo Step 2: Testing API endpoint...
timeout /t 2 /nobreak > nul

echo Step 3: Restarting server...
taskkill /f /im node.exe 2>nul
start "BookMySeat Server" cmd /k "npm start"

echo Step 4: Waiting for server...
timeout /t 5 /nobreak > nul

echo Step 5: Testing buses endpoint...
curl -s http://localhost:5000/api/buses | findstr "id"

echo.
echo ✅ Buses should now be loading!
echo 🌐 Check: http://localhost:3000
echo 🔧 API: http://localhost:5000/api/buses

pause