@echo off
echo ========================================
echo   BookMySeat - Demo Setup & Start
echo ========================================

cd server

echo [1/4] Installing server dependencies...
call npm install

echo [2/4] Setting up demo data...
node demo-setup.js

echo [3/4] Starting server...
start "BookMySeat Server" cmd /k "npm start"

echo [4/4] Starting client...
cd ..\client
call npm install
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ========================================
echo   System Starting...
echo ========================================
echo   Server: http://localhost:5000
echo   Client: http://localhost:3000
echo.
echo   Login Accounts:
echo   Admin: admin@bookmyseat.com / admin123
echo   User:  user@demo.com / user123
echo ========================================

pause