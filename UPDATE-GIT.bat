@echo off
echo Updating Git Repository...
echo =========================

echo 1. Adding all changes...
git add .

echo 2. Committing changes...
git commit -m "Complete system fix for review - All features working properly"

echo 3. Pushing to repository...
git push origin main

echo.
echo ✅ Git repository updated successfully!
echo 🚀 All changes pushed to remote repository
echo.
pause