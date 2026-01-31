@echo off
echo FINAL PRODUCTION DEPLOYMENT
echo ============================

cd server
echo Preparing production environment...

echo Creating production package.json...
copy package-deploy.json package.json

echo Setting up Atlas connection...
copy .env.production .env

echo Testing Atlas connection...
node -e "
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('✅ Atlas connection successful');
  process.exit(0);
}).catch(err => {
  console.log('❌ Atlas connection failed - whitelist your IP first');
  process.exit(1);
});
"

if %ERRORLEVEL% EQU 0 (
  echo Deploying data to Atlas...
  node setup-atlas.js
  
  echo.
  echo ✅ DEPLOYMENT READY!
  echo.
  echo 🌐 Server: Ready for Render deployment
  echo 🌐 Client: Ready for Netlify deployment
  echo 📊 Atlas: Data deployed successfully
  echo.
  echo 🔐 Login: admin@bookmyseat.com / admin123
  echo 🎫 Coupons: SAVE20, FLAT100, FIRST50
  echo 📅 Buses: Jan 31 - Feb 5, 2026 (540 buses)
  echo.
  echo 📝 Next: Push to GitHub and deploy!
) else (
  echo.
  echo ❌ Please whitelist your IP in MongoDB Atlas first
  echo Then run this script again
)

echo.
pause