@echo off
echo.
echo ==========================================
echo   SeatSeek Tourism Application Status
echo ==========================================
echo.

:: Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
) else (
    echo ✅ Node.js is installed: 
    node --version
)

:: Check if MongoDB is running (optional)
echo.
echo Checking MongoDB connection...
mongosh --eval "db.runCommand({connectionStatus: 1})" >nul 2>&1
if errorlevel 1 (
    echo ⚠️  MongoDB might not be running locally
    echo You can either:
    echo   1. Start local MongoDB service
    echo   2. Use MongoDB Atlas cloud database
    echo   3. Update .env file with your MongoDB URI
) else (
    echo ✅ MongoDB connection successful
)

echo.
echo ==========================================
echo   🎯 QUICK START INSTRUCTIONS
echo ==========================================
echo.
echo 1. BACKEND (API Server):
echo    - Open PowerShell as Administrator
echo    - Run: Set-ExecutionPolicy RemoteSigned
echo    - Navigate to: cd backend
echo    - Start server: node server.js
echo    - Backend runs on: http://localhost:5000
echo.
echo 2. FRONTEND (Web Interface):
echo    - Open index.html in any web browser
echo    - OR use VS Code Live Server extension
echo    - OR start HTTP server on port 8080
echo.
echo 3. TEST THE APPLICATION:
echo    - Open browser: http://localhost:8080 (frontend)
echo    - Click the chat button (bottom-right corner)
echo    - Type: "Tell me about Europe tours"
echo    - Verify responses come from the backend API
echo.
echo ==========================================
echo   📞 SUPPORT CONTACT
echo ==========================================
echo   Email: omkarnjadhav6898.in@gmail.com
echo   Phone: 1800 22 0000
echo ==========================================
echo.
pause