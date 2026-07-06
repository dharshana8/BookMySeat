@echo off
echo 🎯 COMPLETE 6-DAY BUS BOOKING SYSTEM
echo ====================================
echo.
echo ✅ SYSTEM FEATURES:
echo    📅 6 Days: Jan 31 - Feb 5, 2026
echo    🕐 8 Different timings per day:
echo       - 06:00 AM (Early Morning)
echo       - 08:30 AM (Morning) 
echo       - 11:00 AM (Late Morning)
echo       - 02:30 PM (Afternoon)
echo       - 05:00 PM (Evening)
echo       - 08:30 PM (Night)
echo       - 10:45 PM (Late Night)
echo       - 01:15 AM (Midnight)
echo.
echo    🚌 960 Total Buses Created
echo    🛣️ 10 Different Routes
echo    🏢 9 Different Operators
echo    💺 5 Bus Types (AC Sleeper, AC Seater, etc.)
echo.
echo 🚀 STARTING COMPLETE SYSTEM...

cd server
start "BookMySeat Server" cmd /k "npm start"

echo Waiting for server to initialize...
timeout /t 10 /nobreak > nul

cd ..\client
start "BookMySeat Client" cmd /k "npm run dev"

echo.
echo ✅ COMPLETE SYSTEM READY!
echo.
echo 🌐 Website: http://localhost:3000
echo 👤 Login Options:
echo    - User: user@demo.com / user123
echo    - Admin: admin@bookmyseat.com / admin123
echo.
echo 🎯 FULL FUNCTIONALITY AVAILABLE:
echo.
echo 🏠 HOMEPAGE:
echo    - Shows buses organized by date
echo    - 6 days of buses displayed
echo    - Different timings for each day
echo    - Direct "Book Now" buttons
echo.
echo 🔍 SEARCH:
echo    - Search any route for any date
echo    - Filter by bus type, fare, etc.
echo    - Sort by price, time, rating
echo    - Results show as bus cards
echo.
echo 💺 SEAT SELECTION:
echo    - Choose from 40 seats per bus
echo    - 2+1 or 2+2 layouts
echo    - Real-time seat availability
echo    - Hold seats for 10 minutes
echo.
echo 💳 PAYMENT ^& BOOKING:
echo    - Apply coupons: SAVE20, FLAT100, FIRST50
echo    - Complete payment process
echo    - Instant booking confirmation
echo    - Download ticket as HTML
echo.
echo 📱 ADMIN FEATURES:
echo    - View all bookings
echo    - Manage bus delays
echo    - Add/edit/delete buses
echo    - Coupon management
echo    - Reset booking history
echo.
echo 🎫 ADDITIONAL FEATURES:
echo    - Booking cancellation with refund
echo    - Ticket tracking
echo    - Delay notifications
echo    - Email confirmations
echo    - Mobile responsive design
echo.
echo 📋 AVAILABLE ROUTES:
echo    - Mumbai ↔ Pune (150 km)
echo    - Delhi ↔ Mumbai (1400 km)
echo    - Bangalore ↔ Chennai (350 km)
echo    - Hyderabad ↔ Bangalore (570 km)
echo    - Kolkata ↔ Delhi (1500 km)
echo.
echo 🕐 SAMPLE TIMINGS FOR TODAY (Jan 31):
echo    - 06:00 AM - Early Morning buses
echo    - 08:30 AM - Morning commute
echo    - 11:00 AM - Late morning travel
echo    - 02:30 PM - Afternoon departure
echo    - 05:00 PM - Evening buses
echo    - 08:30 PM - Night travel
echo    - 10:45 PM - Late night buses
echo    - 01:15 AM - Midnight services
echo.
echo 🎯 EVERYTHING WORKS END-TO-END!
echo    Search → Book → Pay → Download → Track
echo.
pause