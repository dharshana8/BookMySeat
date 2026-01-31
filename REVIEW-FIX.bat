@echo off
echo PERMANENT SYSTEM SETUP
echo ========================

cd server
echo Setting up all permanent data (users, coupons, buses)...
node setup-permanent.js

echo.
echo Testing system functionality...
node test-system.js

echo.
echo Testing system functionality...
node test-system.js

echo.
echo Starting server...
start "Server" cmd /k "npm start"
timeout /t 5 /nobreak > nul

cd ..\client
echo Starting client...
start "Client" cmd /k "npm run dev"

echo.
echo ✅ COMPLETE SYSTEM READY!
echo 🌐 Website: http://localhost:3000
echo.
echo 👤 Admin: admin@bookmyseat.com / admin123
echo 👤 Admin: dharsh@bookmyseat.com / dharsh123
echo 👤 User: user@demo.com / user123
echo.
echo 🎟️ Coupons: SAVE20, FLAT100, FIRST50
echo 📅 8,400 buses for 30 days (Jan 31 - Mar 1, 2026)
echo 💾 All data saved permanently!
echo.
pause