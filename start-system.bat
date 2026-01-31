@echo off
echo ========================================
echo BookMySeat - Complete System Startup
echo ========================================

echo.
echo [1/5] Checking Node.js installation...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found! Please install Node.js first.
    pause
    exit /b 1
)
echo ✅ Node.js is installed

echo.
echo [2/5] Installing server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ❌ Server dependency installation failed
    pause
    exit /b 1
)
echo ✅ Server dependencies installed

echo.
echo [3/5] Testing database connection...
node test-connection.js
if %errorlevel% neq 0 (
    echo ❌ Database connection failed
    pause
    exit /b 1
)
echo ✅ Database connection successful

echo.
echo [4/5] Installing client dependencies...
cd ..\client
call npm install
if %errorlevel% neq 0 (
    echo ❌ Client dependency installation failed
    pause
    exit /b 1
)
echo ✅ Client dependencies installed

echo.
echo [5/5] Starting servers...
echo.
echo Starting backend server on port 5000...
cd ..\server
start "BookMySeat Server" cmd /k "npm start"

timeout /t 5 /nobreak >nul

echo Starting frontend client on port 3000...
cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ========================================
echo ✅ BookMySeat System Started Successfully!
echo ========================================
echo.
echo 🌐 Frontend: http://localhost:3000
echo 🔧 Backend:  http://localhost:5000
echo.
echo Default Login Accounts:
echo 👤 Admin: admin@bookmyseat.com / admin123
echo 👤 Admin: dharsh@bookmyseat.com / dharsh123
echo 👤 User:  user@demo.com / user123
echo.
echo Press any key to close this window...
pause >nul