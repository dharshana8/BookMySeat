@echo off
echo 🔧 FIXING SERVER CONNECTION ISSUE
echo =====================================

echo.
echo 📋 Issue: MongoDB Atlas IP not whitelisted
echo 💡 Solution: Switching to local MongoDB
echo.

cd /d "%~dp0"

echo 🔄 Updating .env to use local MongoDB...
(
echo MONGO_URI=mongodb://localhost:27017/bus_tbooking
echo # MONGO_URI=mongodb+srv://dharshanas2024csbs_db_user:dharshana@cluster0.faq1ant.mongodb.net/bus_tbooking?retryWrites=true^&w=majority^&appName=Cluster0
echo PORT=5000
echo JWT_SECRET=devsecret
) > .env

echo ✅ Updated .env file

echo.
echo 🚀 Starting MongoDB service...
net start MongoDB 2>nul || (
    echo ⚠️  MongoDB service not found. Starting manually...
    start "" "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"
    timeout /t 3 /nobreak > nul
)

echo.
echo 🧪 Testing local connection...
node test-connection-now.js

if %errorlevel% equ 0 (
    echo.
    echo ✅ CONNECTION FIXED! Starting server...
    echo.
    npm start
) else (
    echo.
    echo ❌ Still having issues. Let's install MongoDB locally...
    echo.
    echo 📥 Please install MongoDB Community Server from:
    echo https://www.mongodb.com/try/download/community
    echo.
    echo Or run: INSTALL-MONGODB-SERVICE.bat
    pause
)