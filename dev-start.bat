@echo off
echo 🚌 Starting Safar Sathi in Development Mode...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Check if .env file exists
if not exist .env (
    echo 📝 Creating .env file from template...
    copy env.example .env
    echo ⚠️  Please edit .env file with your database credentials.
    pause
    exit /b 1
)

REM Install backend dependencies
echo 📦 Installing backend dependencies...
npm install

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd "Bus Tracking Dashboard"
npm install
cd ..

REM Start backend in background
echo 🚀 Starting backend server...
start "Safar Sathi Backend" cmd /k "npm run dev"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend
echo 🚀 Starting frontend dashboard...
cd "Bus Tracking Dashboard"
start "Safar Sathi Frontend" cmd /k "npm run dev"
cd ..

echo.
echo 🎉 Development servers are starting!
echo.
echo 📱 Frontend Dashboard: http://localhost:3000
echo 🔧 Backend API: http://localhost:5000
echo.
echo ⚠️  Note: Make sure PostgreSQL and Redis are running locally
echo    or use Docker for database services only.
echo.
pause

