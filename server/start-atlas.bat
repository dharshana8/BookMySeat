@echo off
echo 🚀 STARTING BOOKMYSEAT SERVER
echo =============================

cd /d "%~dp0"

echo 📋 Checking MongoDB Atlas connection...
echo.
echo ⚠️  IMPORTANT: Make sure your IP is whitelisted in MongoDB Atlas
echo 🔗 Go to: https://cloud.mongodb.com
echo 📍 Network Access → Add IP Address → 0.0.0.0/0
echo.

echo 🔄 Starting server...
npm start

if %errorlevel% neq 0 (
    echo.
    echo ❌ Server failed to start
    echo.
    echo 🔧 Common fixes:
    echo 1. Whitelist IP 0.0.0.0/0 in MongoDB Atlas
    echo 2. Check internet connection
    echo 3. Verify MongoDB Atlas credentials
    echo.
    pause
) else (
    echo ✅ Server started successfully!
)