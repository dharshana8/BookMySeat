@echo off
echo MONGODB ATLAS DEPLOYMENT
echo =========================

cd server
echo Setting up data for MongoDB Atlas...
echo Jan 31, 2026 + 5 extra days (6 days total)
echo.

node setup-atlas.js

echo.
echo ✅ ATLAS DEPLOYMENT COMPLETE!
echo.
echo 🌐 Your Atlas database now contains:
echo 👥 3 Users (2 admins, 1 user)
echo 🎫 3 Active Coupons
echo 🚌 Buses for 6 days (Jan 31 - Feb 5, 2026)
echo.
echo 🔐 Login Credentials:
echo    admin@bookmyseat.com / admin123
echo    dharsh@bookmyseat.com / dharsh123
echo    user@demo.com / user123
echo.
echo 🎟️ Coupon Codes: SAVE20, FLAT100, FIRST50
echo.
echo 📝 Next Steps:
echo 1. Update your .env files with Atlas connection string
echo 2. Deploy to your hosting platform
echo 3. Test the live application
echo.
pause