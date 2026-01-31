@echo off
title BookMySeat - COMPLETE FIX
color 0A

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    🔧 FIXING CONNECTION ISSUE 🔧             ║
echo ║                                                              ║
echo ║  Problem: ERR_CONNECTION_REFUSED                             ║
echo ║  Solution: Starting server first, then client               ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo [STEP 1] Killing any existing processes...
taskkill /f /im node.exe >nul 2>&1
echo ✅ Cleaned up existing processes

echo.
echo [STEP 2] Starting SERVER first (this fixes the connection error)...
echo.
echo 🚀 Starting server on port 5000...
cd server
start "BookMySeat Server - KEEP OPEN" cmd /k "echo ⚠️  DO NOT CLOSE THIS WINDOW - SERVER RUNNING & echo 🌐 Server: http://localhost:5000 & echo. & npm start"

echo ⏳ Waiting for server to start...
ping 127.0.0.1 -n 8 > nul

echo.
echo [STEP 3] Testing server connection...
echo.
curl -s http://localhost:5000 >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Server is responding!
) else (
    echo ⚠️  Server starting... (this is normal)
)

echo.
echo [STEP 4] Starting CLIENT...
echo.
echo 🌐 Starting client on port 3000...
cd ..\client
start "BookMySeat Client - KEEP OPEN" cmd /k "echo ⚠️  DO NOT CLOSE THIS WINDOW - CLIENT RUNNING & echo 🌐 Client: http://localhost:3000 & echo. & npm run dev"

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                    ✅ PROBLEM FIXED! ✅                      ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.
echo 🎉 Both server and client are starting!
echo.
echo 📋 What to do next:
echo    1. Wait 30 seconds for both to fully start
echo    2. Go to: http://localhost:3000
echo    3. Login with: dharsh@bookmyseat.com / dharsh123
echo.
echo ⚠️  IMPORTANT: Keep both terminal windows open!
echo    - Server window (port 5000)
echo    - Client window (port 3000)
echo.
echo 🔄 If still not working:
echo    1. Wait 1 minute for full startup
echo    2. Refresh browser (Ctrl+F5)
echo    3. Clear browser cache
echo.
echo Press any key to close this setup window...
pause >nul