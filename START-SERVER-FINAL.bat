@echo off
title BookMySeat Server - MUST KEEP OPEN
color 0A
cls

echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    STARTING BOOKMYSEAT SERVER                ║
echo ║                                                              ║
echo ║  ⚠️  KEEP THIS WINDOW OPEN - SERVER RUNNING HERE            ║
echo ║                                                              ║
echo ║  🌐 Server URL: http://localhost:5000                       ║
echo ║  🔄 After server starts, refresh your browser               ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [1] Navigating to server directory...
cd /d "d:\mernstack_internship1\bus_tbooking\server"
if %errorlevel% neq 0 (
    echo ❌ Failed to navigate to server directory
    pause
    exit /b 1
)
echo ✅ In server directory

echo.
echo [2] Checking if Node.js is available...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found
    pause
    exit /b 1
)
echo ✅ Node.js is available

echo.
echo [3] Starting server...
echo 🚀 Server is starting on port 5000...
echo ⚠️  DO NOT CLOSE THIS WINDOW!
echo.

node index.js

echo.
echo ❌ Server stopped unexpectedly
pause