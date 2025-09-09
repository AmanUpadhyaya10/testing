@echo off
echo 🚌 Starting Safar Sathi with Docker (Database Only)...

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker first.
    pause
    exit /b 1
)

REM Start only database services
echo 🐳 Starting database services...
docker-compose up -d postgres redis

REM Wait for services to be ready
echo ⏳ Waiting for database services to start...
timeout /t 10 /nobreak >nul

REM Check if services are healthy
echo 🔍 Checking service health...

REM Check PostgreSQL
docker-compose exec -T postgres pg_isready -U postgres >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ PostgreSQL is ready
) else (
    echo ❌ PostgreSQL is not ready
)

REM Check Redis
docker-compose exec -T redis redis-cli ping >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ Redis is ready
) else (
    echo ❌ Redis is not ready
)

REM Install and start backend locally
echo 📦 Installing backend dependencies...
npm install

REM Run database migrations
echo 🗄️  Running database migrations...
npm run migrate

REM Seed database with sample data
echo 🌱 Seeding database with sample data...
npm run seed

REM Start backend
echo 🚀 Starting backend server...
start "Safar Sathi Backend" cmd /k "npm run dev"

REM Wait a moment
timeout /t 3 /nobreak >nul

REM Install and start frontend
echo 📦 Installing frontend dependencies...
cd "Bus Tracking Dashboard"
npm install

echo 🚀 Starting frontend dashboard...
start "Safar Sathi Frontend" cmd /k "npm run dev"
cd ..

echo.
echo 🎉 Safar Sathi is now running!
echo.
echo 📱 Frontend Dashboard: http://localhost:3000
echo 🔧 Backend API: http://localhost:5000
echo 📊 API Health: http://localhost:5000/health
echo.
echo 👤 Default Login Credentials:
echo    Admin: admin@safarsathi.com / admin123
echo    Driver: driver1@safarsathi.com / driver123
echo.
echo 🛑 To stop the database services, run: docker-compose down
echo.
pause

