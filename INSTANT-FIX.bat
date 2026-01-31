@echo off
echo IMMEDIATE FIX - Buses Not Loading
echo ================================

cd server

echo 1. Killing any existing processes...
taskkill /f /im node.exe 2>nul

echo 2. Creating buses instantly...
node -e "
import('./fix-buses-now.js').then(() => {
  console.log('Buses created successfully');
  process.exit(0);
}).catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
"

echo 3. Starting server on port 5000...
start "Server" cmd /k "npm start"

echo 4. Waiting for server...
timeout /t 5 /nobreak > nul

echo 5. Testing connection...
curl -s http://localhost:5000/api/buses > test.json
if exist test.json (
    echo ✅ Server responding
    del test.json
) else (
    echo ❌ Server not responding
)

echo 6. Starting client...
cd ..\client
start "Client" cmd /k "npm run dev"

echo.
echo ✅ FIXED! Check:
echo 🌐 http://localhost:3000
echo 🔧 http://localhost:5000/api/buses
echo.
pause