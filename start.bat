@echo off
echo 🚌 Starting Safar Sathi Bus Tracking System...

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker first.
    pause
    exit /b 1
)

REM Check if .env file exists
if not exist .env (
    echo 📝 Creating .env file from template...
    copy env.example .env
    echo ⚠️  Please edit .env file with your database credentials before running again.
    pause
    exit /b 1
)

REM Start services with Docker Compose
echo 🐳 Starting services with Docker Compose...
docker-compose up -d

REM Wait for services to be ready
echo ⏳ Waiting for services to start...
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

REM Check API
curl -f http://localhost:5000/health >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ API is ready
) else (
    echo ❌ API is not ready
)

REM Run database migrations
echo 🗄️  Running database migrations...
docker-compose exec app npm run migrate

REM Seed database with sample data
echo 🌱 Seeding database with sample data...
docker-compose exec app npm run seed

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
echo 🛑 To stop the services, run: docker-compose down
echo.
pause

