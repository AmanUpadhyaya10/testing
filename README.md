# Safar Sathi - Real-time Bus Tracking System

A comprehensive bus tracking and fleet management system built with Node.js, React, PostgreSQL, and Redis. Features real-time location tracking, route management, and a modern dashboard interface.

## 🚀 Features

- **Real-time Tracking**: Live bus location updates using WebSockets
- **Fleet Management**: Complete vehicle and driver management
- **Route Planning**: Interactive route mapping and journey planning
- **Analytics Dashboard**: Performance metrics and insights
- **Mobile Responsive**: Works on all devices
- **Authentication**: Secure user authentication and authorization
- **Scalable Architecture**: Microservices-ready with Docker support

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │    │   Node.js API   │    │   PostgreSQL    │
│   (Port 3000)   │◄──►│   (Port 5000)   │◄──►│   (Port 5432)   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                              │
                              ▼
                       ┌─────────────────┐
                       │     Redis       │
                       │   (Port 6379)   │
                       └─────────────────┘
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Socket.IO** - Real-time communication
- **PostgreSQL** - Primary database
- **PostGIS** - Geographic data support
- **Redis** - Caching and pub/sub
- **JWT** - Authentication
- **Winston** - Logging

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Radix UI** - Component library
- **Socket.IO Client** - Real-time updates
- **Recharts** - Data visualization

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL 15+ with PostGIS
- Redis 7+
- Docker & Docker Compose (optional)

## 🚀 Quick Start

### Option 1: Docker Compose (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd safar-sathi
   ```

2. **Start all services**
   ```bash
   docker-compose up -d
   ```

3. **Initialize the database**
   ```bash
   docker-compose exec app npm run migrate
   docker-compose exec app npm run seed
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health: http://localhost:5000/health

### Option 2: Manual Setup

1. **Install dependencies**
   ```bash
   # Backend
   npm install
   
   # Frontend
   cd "Bus Tracking Dashboard"
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your database credentials
   ```

3. **Set up the database**
   ```bash
   # Create database
   createdb safar_sathi
   
   # Run migrations
   npm run migrate
   
   # Seed sample data
   npm run seed
   ```

4. **Start the services**
   ```bash
   # Terminal 1: Backend
   npm run dev
   
   # Terminal 2: Frontend
   cd "Bus Tracking Dashboard"
   npm run dev
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL=postgresql://username:password@localhost:5432/safar_sathi
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=your-redis-password

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment

Create a `.env` file in the `Bus Tracking Dashboard` directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## 📊 Default Credentials

After running the seed script, you can log in with:

- **Admin**: admin@safarsathi.com / admin123
- **Driver**: driver1@safarsathi.com / driver123

## 🗄️ Database Schema

The system uses the following main entities:

- **Users** - Authentication and user management
- **Drivers** - Driver profiles and licensing
- **Vehicles** - Bus fleet management
- **Routes** - Bus route definitions
- **Bus Stops** - Geographic stop locations
- **Trips** - Journey instances
- **Vehicle Locations** - Real-time tracking data

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Vehicles
- `GET /api/vehicles` - List all vehicles
- `GET /api/vehicles/:id` - Get vehicle details
- `POST /api/vehicles` - Create vehicle
- `PUT /api/vehicles/:id` - Update vehicle

### Trips
- `GET /api/trips` - List all trips
- `GET /api/trips/:id` - Get trip details
- `POST /api/trips` - Create trip

### Real-time
- `GET /api/realtime/vehicles/:id/location` - Get vehicle location
- `GET /api/realtime/trips/:id/etas` - Get trip ETAs

## 🔄 Real-time Features

The system uses WebSockets for real-time updates:

- **Location Updates** - Live bus positions
- **ETA Calculations** - Arrival time estimates
- **Passenger Counts** - Real-time occupancy
- **Trip Status** - Journey state changes

## 🧪 Testing

```bash
# Run backend tests
npm test

# Run frontend tests
cd "Bus Tracking Dashboard"
npm test
```

## 📈 Monitoring

- **Health Check**: `GET /health`
- **Logs**: Stored in `logs/` directory
- **Metrics**: Available via API endpoints

## 🚀 Deployment

### Production Docker

```bash
# Build and start
docker-compose -f docker-compose.prod.yml up -d

# Scale services
docker-compose up -d --scale app=3
```

### Manual Deployment

1. **Build frontend**
   ```bash
   cd "Bus Tracking Dashboard"
   npm run build
   ```

2. **Start backend**
   ```bash
   NODE_ENV=production npm start
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:

- Create an issue on GitHub
- Check the documentation
- Review the API endpoints

## 🔮 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Route optimization
- [ ] Passenger app
- [ ] Integration with payment systems
- [ ] Multi-language support

---

**Safar Sathi** - Making public transportation smarter and more accessible! 🚌✨