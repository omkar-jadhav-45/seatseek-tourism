@echo off
echo 🦀 SeatSeek Tourism - Rust Integration Setup Check
echo =====================================================
echo.

echo [1/5] Checking Rust installation...
where rustc >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Rust is not installed or not in PATH
    echo.
    echo To install Rust:
    echo 1. Visit https://rustup.rs/
    echo 2. Download and run rustup-init.exe
    echo 3. Follow the installation instructions
    echo 4. Restart your terminal and run this script again
    echo.
    pause
    exit /b 1
) else (
    echo ✅ Rust is installed
    rustc --version
    echo.
)

echo [2/5] Checking Cargo (Rust package manager)...
where cargo >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Cargo is not installed or not in PATH
    echo.
    pause
    exit /b 1
) else (
    echo ✅ Cargo is available
    cargo --version
    echo.
)

echo [3/5] Checking wasm-pack for WebAssembly compilation...
where wasm-pack >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️ wasm-pack not found, attempting to install...
    cargo install wasm-pack
    if %errorlevel% neq 0 (
        echo ❌ Failed to install wasm-pack
        echo You can install it manually: cargo install wasm-pack
        pause
        exit /b 1
    ) else (
        echo ✅ wasm-pack installed successfully
    )
) else (
    echo ✅ wasm-pack is available
    wasm-pack --version
    echo.
)

echo [4/5] Checking Node.js for local development server...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ⚠️ Node.js not found - recommended for development server
    echo You can install it from https://nodejs.org/
    echo.
) else (
    echo ✅ Node.js is available
    node --version
    echo.
)

echo [5/5] Checking project structure...
if exist "rust\Cargo.toml" (
    echo ✅ Rust project structure found
) else (
    echo ❌ Rust project structure not found
    echo Make sure rust\Cargo.toml exists
    pause
    exit /b 1
)

echo.
echo 🎉 Environment check completed!
echo.
echo Next steps:
echo 1. Run 'build-rust.bat' to compile Rust to WebAssembly
echo 2. Open 'rust-dashboard.html' to see performance metrics
echo 3. Open 'rust-tests.html' to run integration tests
echo 4. For development, use a local server (not file:// protocol)
echo.

echo Would you like to:
echo [1] Build Rust WebAssembly now
echo [2] Start a simple HTTP server (if Node.js available)
echo [3] Exit
echo.
set /p choice="Enter your choice (1-3): "

if "%choice%"=="1" (
    echo.
    echo Building Rust WebAssembly...
    call build-rust.bat
) else if "%choice%"=="2" (
    where node >nul 2>&1
    if %errorlevel% neq 0 (
        echo Node.js not available for HTTP server
        pause
    ) else (
        echo.
        echo Starting HTTP server on http://localhost:8000
        echo Press Ctrl+C to stop the server
        echo.
        node -e "const http=require('http'),fs=require('fs'),path=require('path');http.createServer((req,res)=>{const file=req.url==='/'?'/index.html':req.url;const filePath=path.join(__dirname,file);fs.readFile(filePath,(err,data)=>{if(err){res.writeHead(404);res.end('Not found');return;}const ext=path.extname(filePath);const contentType={'html':'text/html','css':'text/css','js':'application/javascript','png':'image/png','jpg':'image/jpeg','jpeg':'image/jpeg','gif':'image/gif','svg':'image/svg+xml','wasm':'application/wasm'}[ext.slice(1)]||'text/plain';res.writeHead(200,{'Content-Type':contentType});res.end(data);});}).listen(8000,()=>console.log('Server running at http://localhost:8000'));"
    )
) else (
    echo.
    echo Setup complete! You can now use the Rust-powered features.
    echo.
)

pause