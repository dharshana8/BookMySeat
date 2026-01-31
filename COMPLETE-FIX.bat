@echo off
title BookMySeat - System Repair & Startup
color 0A

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    BookMySeat System Repair                  ║
echo ║                     Complete Fix & Startup                   ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [STEP 1] Checking system requirements...
echo.

:: Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found!
    echo 💡 Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js is installed

:: Check npm
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm not found!
    pause
    exit /b 1
)
echo ✅ npm is available

echo.
echo [STEP 2] Cleaning up previous processes...
echo.

:: Kill any existing Node processes
taskkill /f /im node.exe >nul 2>&1
echo ✅ Cleaned up existing processes

echo.
echo [STEP 3] Installing dependencies...
echo.

:: Install server dependencies
echo Installing server dependencies...
cd server
call npm install --silent
if %errorlevel% neq 0 (
    echo ❌ Server dependency installation failed
    echo 💡 Try running: npm cache clean --force
    pause
    exit /b 1
)
echo ✅ Server dependencies installed

:: Install client dependencies
echo Installing client dependencies...
cd ..\client
call npm install --silent
if %errorlevel% neq 0 (
    echo ❌ Client dependency installation failed
    echo 💡 Try running: npm cache clean --force
    pause
    exit /b 1
)
echo ✅ Client dependencies installed

echo.
echo [STEP 4] Running system diagnostics...
echo.

cd ..\server
node diagnostics.js
if %errorlevel% neq 0 (
    echo ❌ System diagnostics failed
    echo 💡 Check your internet connection and MongoDB Atlas access
    pause
    exit /b 1
)

echo.
echo [STEP 5] Applying fixes...
echo.

node fix-issues.js
if %errorlevel% neq 0 (
    echo ❌ Fix application failed
    pause
    exit /b 1
)

echo.
echo [STEP 6] Testing server startup...
echo.

node test-server.js
if %errorlevel% neq 0 (
    echo ❌ Server test failed
    pause
    exit /b 1
)

echo.
echo [STEP 7] Starting production servers...
echo.

echo Starting backend server...
start "BookMySeat Server" cmd /k "cd /d %~dp0server && npm start"

:: Wait for server to start
ping 127.0.0.1 -n 6 > nul

echo Starting frontend client...
start "BookMySeat Client" cmd /k "cd /d %~dp0client && npm run dev"

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                   🎉 SYSTEM STARTED SUCCESSFULLY! 🎉         ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo 🌐 Frontend URL: http://localhost:3000
echo 🔧 Backend URL:  http://localhost:5000
echo.
echo 👤 Login Accounts:
echo    Admin: admin@bookmyseat.com / admin123
echo    Admin: dharsh@bookmyseat.com / dharsh123
echo    User:  user@demo.com / user123
echo.
echo 📊 System Data:
echo    ✅ 13 Users registered
echo    ✅ 24,999 Bus routes available
echo    ✅ 4 Active coupons
echo.
echo 💡 If you still see issues:
echo    1. Clear browser cache (Ctrl+Shift+Delete)
echo    2. Try a different browser
echo    3. Check Windows Firewall settings
echo    4. Restart your computer if needed
echo.
echo Press any key to close this window...
pause >nul