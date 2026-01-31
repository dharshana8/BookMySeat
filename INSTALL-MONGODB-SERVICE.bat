@echo off
echo 🔧 SETTING UP MONGODB AS WINDOWS SERVICE
echo ========================================

echo 📂 Creating MongoDB directories...
if not exist "C:\data\db" mkdir "C:\data\db"
if not exist "C:\data\log" mkdir "C:\data\log"

echo 📝 Creating MongoDB config file...
echo systemLog: > "C:\data\mongod.cfg"
echo   destination: file >> "C:\data\mongod.cfg"
echo   path: C:\data\log\mongod.log >> "C:\data\mongod.cfg"
echo storage: >> "C:\data\mongod.cfg"
echo   dbPath: C:\data\db >> "C:\data\mongod.cfg"

echo 🔧 Installing MongoDB as Windows Service...
mongod --config "C:\data\mongod.cfg" --install

echo ▶️ Starting MongoDB service...
net start MongoDB

echo ✅ MongoDB is now running as a Windows service!
echo 💡 It will automatically start when Windows boots.
echo.
pause