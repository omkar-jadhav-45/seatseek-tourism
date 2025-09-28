@echo off
echo Starting SeatSeek Tourism Application...
echo.

echo Checking Node.js and npm versions...
node --version
npm --version
echo.

echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Failed to install backend dependencies
    pause
    exit /b 1
)
echo.

echo Seeding database with 250+ destinations...
call npm run seed
if %errorlevel% neq 0 (
    echo Warning: Database seeding failed. You may need to start MongoDB first.
    echo.
)

echo Starting backend server...
start "Backend Server" cmd /k "npm run dev"
echo.

echo Backend server starting at http://localhost:5000
echo.

cd ..
echo.

echo Opening tourism application...
echo You can now:
echo 1. Open login.html in your browser for the 3D login page
echo 2. Use credentials: omkarnjadhav6898.in@gmail.com / 8459390980
echo 3. Access the destinations page after login
echo.

echo Starting frontend...
start "Frontend" http://127.0.0.1:5500/login.html

pause