#!/bin/bash

# Safar Sathi - Startup Script
echo "🚌 Starting Safar Sathi Bus Tracking System..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp env.example .env
    echo "⚠️  Please edit .env file with your database credentials before running again."
    exit 1
fi

# Start services with Docker Compose
echo "🐳 Starting services with Docker Compose..."
docker-compose up -d

# Wait for services to be ready
echo "⏳ Waiting for services to start..."
sleep 10

# Check if services are healthy
echo "🔍 Checking service health..."

# Check PostgreSQL
if docker-compose exec -T postgres pg_isready -U postgres > /dev/null 2>&1; then
    echo "✅ PostgreSQL is ready"
else
    echo "❌ PostgreSQL is not ready"
fi

# Check Redis
if docker-compose exec -T redis redis-cli ping > /dev/null 2>&1; then
    echo "✅ Redis is ready"
else
    echo "❌ Redis is not ready"
fi

# Check API
if curl -f http://localhost:5000/health > /dev/null 2>&1; then
    echo "✅ API is ready"
else
    echo "❌ API is not ready"
fi

# Run database migrations
echo "🗄️  Running database migrations..."
docker-compose exec app npm run migrate

# Seed database with sample data
echo "🌱 Seeding database with sample data..."
docker-compose exec app npm run seed

echo ""
echo "🎉 Safar Sathi is now running!"
echo ""
echo "📱 Frontend Dashboard: http://localhost:3000"
echo "🔧 Backend API: http://localhost:5000"
echo "📊 API Health: http://localhost:5000/health"
echo ""
echo "👤 Default Login Credentials:"
echo "   Admin: admin@safarsathi.com / admin123"
echo "   Driver: driver1@safarsathi.com / driver123"
echo ""
echo "🛑 To stop the services, run: docker-compose down"
echo ""

