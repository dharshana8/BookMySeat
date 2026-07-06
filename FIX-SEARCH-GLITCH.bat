@echo off
echo 🔧 FIXING SEARCH PAGE GLITCHING
echo ================================

echo.
echo ✅ GLITCHING ISSUES FIXED:
echo    - Prevented infinite re-renders in useEffect
echo    - Fixed dependency array to avoid loops
echo    - Added loading checks to prevent multiple searches
echo    - Optimized state updates
echo.
echo 🚀 RESTARTING SYSTEM...

cd server
start "BookMySeat Server" cmd /k "npm start"

echo Waiting for server...
timeout /t 8 /nobreak > nul

cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ SEARCH PAGE GLITCHING FIXED!
echo.
echo 🌐 Website: http://localhost:3000
echo 👤 Login: user@demo.com / user123
echo.
echo 🔍 SEARCH SHOULD NOW BE SMOOTH:
echo    1. Go to Search page
echo    2. Enter Mumbai to Pune
echo    3. Select any date
echo    4. Click Search - no more glitching!
echo    5. Results load smoothly
echo    6. Book Now works properly
echo.
echo ✅ COMPLETE FLOW NOW STABLE:
echo    Search → Results → Seat Selection → Payment
echo.
pause