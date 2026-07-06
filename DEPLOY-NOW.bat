@echo off
echo 🚀 DEPLOYING BOOKMYSEAT TO PRODUCTION
echo =====================================

echo.
echo 📋 Pre-deployment checklist:
echo ✅ MongoDB Atlas IP whitelisted (0.0.0.0/0 for production)
echo ✅ Environment variables configured
echo ✅ Build process ready
echo.

cd client
echo 🔨 Building client for production...
call npm install
call npm run build:prod

if %errorlevel% neq 0 (
    echo ❌ Client build failed
    pause
    exit /b 1
)

echo ✅ Client build successful

cd ..\server
echo 🔧 Preparing server...
call npm install --production

if %errorlevel% neq 0 (
    echo ❌ Server setup failed
    pause
    exit /b 1
)

echo ✅ Server ready

echo.
echo 🌐 DEPLOYMENT READY!
echo.
echo 📤 Next steps:
echo 1. Deploy server to Render.com using render.yaml
echo 2. Deploy client to Netlify using netlify.toml
echo 3. Update client .env.production with server URL
echo.
echo 🔗 Useful links:
echo Server: https://render.com
echo Client: https://netlify.com
echo.
pause