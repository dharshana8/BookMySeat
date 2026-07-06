@echo off
echo 🔧 FIXING DELAY MANAGEMENT GLITCHING
echo ====================================

echo.
echo ✅ GLITCHING ISSUE FIXED:
echo    - Reduced auto-refresh from 30 seconds to 2 minutes
echo    - Added check to prevent refresh while typing
echo    - System won't refresh if input fields are active
echo    - Delay management typing should be smooth now
echo.
echo 🚀 RESTARTING SYSTEM...

cd server
start "BookMySeat Server" cmd /k "npm start"

echo Waiting for server...
timeout /t 8 /nobreak > nul

cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ DELAY MANAGEMENT GLITCHING FIXED!
echo.
echo 🌐 Website: http://localhost:3000
echo 👤 Login: admin@bookmyseat.com / admin123
echo.
echo 🔧 TO TEST DELAY MANAGEMENT:
echo    1. Login as admin
echo    2. Go to "Delay Management" tab
echo    3. Type in delay minutes and reason fields
echo    4. Should no longer glitch while typing
echo    5. Auto-refresh now happens every 2 minutes
echo    6. Won't refresh while you're typing
echo.
echo ✅ SMOOTH TYPING EXPERIENCE NOW!
echo.
pause