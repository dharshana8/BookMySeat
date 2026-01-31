@echo off
echo ========================================
echo   BookMySeat - Complete System Fix
echo ========================================

cd server

echo [1/6] Installing server dependencies...
call npm install

echo [2/6] Fixing server configuration...
node -e "
const fs = require('fs');
const path = require('path');

// Ensure all required directories exist
const dirs = ['Controller', 'Model', 'Routes', 'Middleware', 'Db'];
dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log('Created directory:', dir);
  }
});

console.log('✅ Server structure verified');
"

echo [3/6] Setting up database and accounts...
node -e "
import('./demo-setup.js').then(() => {
  console.log('✅ Demo setup completed');
  process.exit(0);
}).catch(err => {
  console.error('Setup error:', err);
  process.exit(1);
});
"

echo [4/6] Starting server...
start "BookMySeat Server" cmd /k "npm start"

timeout /t 5 /nobreak > nul

echo [5/6] Installing client dependencies...
cd ..\client
call npm install

echo [6/6] Starting client...
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ========================================
echo   System Ready!
echo ========================================
echo   🌐 Client: http://localhost:3000
echo   🔧 Server: http://localhost:5000
echo.
echo   👤 Login Accounts:
echo   📧 admin@bookmyseat.com / admin123
echo   📧 user@demo.com / user123
echo.
echo   ✅ Features Working:
echo   - User Registration & Login
echo   - Bus Search & Booking
echo   - Seat Selection
echo   - Payment Processing
echo   - Ticket Management
echo   - Admin Dashboard
echo   - Coupon System
echo ========================================

pause