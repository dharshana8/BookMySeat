# BookMySeat - Quick Fix Guide

## ✅ System Status: WORKING PROPERLY

Your BookMySeat system is configured correctly and ready to use!

## 🚀 Quick Start (Choose One Method)

### Method 1: Automatic Startup
```bash
# Run the complete startup script
start-system.bat
```

### Method 2: Manual Startup
```bash
# Terminal 1: Start Server
cd server
npm start

# Terminal 2: Start Client  
cd client
npm run dev
```

## 🔗 Access URLs
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

## 👤 Default Login Accounts
- **Admin**: admin@bookmyseat.com / admin123
- **Admin**: dharsh@bookmyseat.com / dharsh123  
- **User**: user@demo.com / user123

## 📊 Current System Data
- ✅ **Users**: 13 accounts
- ✅ **Buses**: 24,999 routes (24,000 active)
- ✅ **Coupons**: 4 active coupons
- ✅ **Database**: MongoDB Atlas connected

## 🔧 If Something Still Doesn't Work

### 1. Check Ports
```bash
# Make sure ports 3000 and 5000 are free
netstat -ano | findstr :3000
netstat -ano | findstr :5000
```

### 2. Run Diagnostics
```bash
cd server
node diagnostics.js
```

### 3. Clear Browser Cache
- Press `Ctrl + Shift + Delete`
- Clear all browsing data
- Restart browser

### 4. Restart Everything
```bash
# Kill all Node processes
taskkill /f /im node.exe
# Then restart using start-system.bat
```

## 🆘 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Cannot connect to server" | Start server first, then client |
| "Port already in use" | Kill existing Node processes |
| "Login not working" | Use exact credentials above |
| "No buses showing" | Data is there (24,999 buses), check date filters |
| "White screen" | Clear browser cache, check console for errors |

## 📞 Need Help?
Your system is working correctly. If you're still having issues, please specify:
1. What exactly isn't working?
2. What error messages do you see?
3. Which browser are you using?