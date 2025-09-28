@echo off
echo Starting SeatSeek Tourism Application...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Check if MongoDB is running (optional - will use MongoDB Atlas if configured)
echo Checking MongoDB connection...

REM Navigate to backend directory
cd backend

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing backend dependencies...
    npm install
    if %errorlevel% neq 0 (
        echo Error: Failed to install dependencies!
        pause
        exit /b 1
    )
    echo.
)

REM Initialize database if not already done
echo Initializing database...
node scripts/initDatabase.js
echo.

REM Seed database with sample tours
echo Seeding database with sample tours...
node scripts/seedDatabase.js
echo.

REM Start the backend server
echo Starting backend server on http://localhost:5000...
echo.
start /b node server.js

REM Wait a few seconds for server to start
timeout /t 3 /nobreak >nul

REM Navigate back to frontend
cd ..

REM Start frontend with a local server
echo Starting frontend server...
echo.
echo Your SeatSeek Tourism application will open in your browser.
echo.
echo Backend API: http://localhost:5000
echo Frontend: http://localhost:8080
echo.
echo Admin Login:
echo Email: omkarnjadhav6898.in@gmail.com
echo Password: admin123
echo.

REM Start a simple HTTP server for frontend
if exist "C:\Python*\python.exe" (
    python -m http.server 8080
) else if exist "python" (
    python -m http.server 8080
) else (
    echo Starting with Node.js http-server...
    npx http-server -p 8080 -o
)

pause