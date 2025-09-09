import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('authToken');
  }

  connect(): Promise<Socket> {
    return new Promise((resolve, reject) => {
      if (this.socket?.connected) {
        resolve(this.socket);
        return;
      }

      const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
      
      this.socket = io(socketUrl, {
        auth: {
          token: this.token,
        },
        transports: ['websocket', 'polling'],
      });

      this.socket.on('connect', () => {
        console.log('Connected to server');
        resolve(this.socket!);
      });

      this.socket.on('connect_error', (error) => {
        console.error('Connection error:', error);
        reject(error);
      });

      this.socket.on('disconnect', (reason) => {
        console.log('Disconnected from server:', reason);
      });

      this.socket.on('error', (error) => {
        console.error('Socket error:', error);
      });
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  // Subscribe to vehicle updates
  subscribeToVehicle(vehicleId: string) {
    if (this.socket) {
      this.socket.emit('subscribe_vehicle', vehicleId);
    }
  }

  // Unsubscribe from vehicle updates
  unsubscribeFromVehicle(vehicleId: string) {
    if (this.socket) {
      this.socket.emit('unsubscribe_vehicle', vehicleId);
    }
  }

  // Subscribe to route updates
  subscribeToRoute(routeId: string) {
    if (this.socket) {
      this.socket.emit('subscribe_route', routeId);
    }
  }

  // Unsubscribe from route updates
  unsubscribeFromRoute(routeId: string) {
    if (this.socket) {
      this.socket.emit('unsubscribe_route', routeId);
    }
  }

  // Listen for location updates
  onLocationUpdate(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('location_update', callback);
    }
  }

  // Listen for vehicle location updates
  onVehicleLocationUpdate(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('vehicle_location_update', callback);
    }
  }

  // Listen for route vehicle updates
  onRouteVehicleUpdate(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('route_vehicle_update', callback);
    }
  }

  // Listen for ETA updates
  onETAUpdate(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('eta_update', callback);
    }
  }

  // Listen for trip status updates
  onTripStatusUpdate(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('trip_status_update', callback);
    }
  }

  // Listen for passenger count updates
  onPassengerCountUpdate(callback: (data: any) => void) {
    if (this.socket) {
      this.socket.on('passenger_count_update', callback);
    }
  }

  // Remove all listeners
  removeAllListeners() {
    if (this.socket) {
      this.socket.removeAllListeners();
    }
  }

  // Get socket instance
  getSocket(): Socket | null {
    return this.socket;
  }

  // Check if connected
  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

export const socketService = new SocketService();
export default socketService;

