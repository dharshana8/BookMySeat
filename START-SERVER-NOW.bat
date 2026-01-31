@echo off
title START SERVER NOW - Fix Connection Error
color 0C

echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                  🚨 FIXING CONNECTION ERROR 🚨               ║
echo ║                                                              ║
echo ║  The client is running but SERVER IS NOT RUNNING!           ║
echo ║  Starting server now...                                      ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

echo 🚀 Starting server on port 5000...
cd server

echo ✅ Server starting - DO NOT CLOSE THIS WINDOW!
echo 🌐 Server will be available at: http://localhost:5000
echo 🔄 Go back to your browser and refresh the page
echo.

npm start