@echo off
echo 🚌 Setting up Safar Sathi for development...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

REM Check if PostgreSQL is running
pg_isready -h localhost -p 5432 >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ PostgreSQL is not running. Please start PostgreSQL first.
    pause
    exit /b 1
)

REM Check if Redis is running
redis-cli ping >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Redis is not running. Please start Redis first.
    pause
    exit /b 1
)

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file from template...
    copy env.example .env
    echo ⚠️  Please edit .env file with your database credentials.
)

REM Install backend dependencies
echo 📦 Installing backend dependencies...
npm install

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd "Bus Tracking Dashboard"
npm install
cd ..

REM Run database migrations
echo 🗄️  Running database migrations...
npm run migrate

REM Seed database with sample data
echo 🌱 Seeding database with sample data...
npm run seed

echo.
echo ✅ Development setup completed!
echo.
echo 🚀 To start the development servers:
echo    Backend: npm run dev
echo    Frontend: cd "Bus Tracking Dashboard" ^&^& npm run dev
echo.
echo 📱 Frontend will be available at: http://localhost:3000
echo 🔧 Backend API will be available at: http://localhost:5000
echo.
pause

