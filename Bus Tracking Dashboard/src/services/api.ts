// API service for communicating with the backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiService {
  private token: string | null = null;

  constructor() {
    this.token = localStorage.getItem('authToken');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Authentication
  async login(email: string, password: string) {
    const response = await this.request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    this.token = response.token;
    localStorage.setItem('authToken', response.token);
    return response;
  }

  async logout() {
    this.token = null;
    localStorage.removeItem('authToken');
  }

  // Vehicles
  async getVehicles() {
    return this.request<{ vehicles: any[] }>('/vehicles');
  }

  async getVehicle(id: string) {
    return this.request<{ vehicle: any }>(`/vehicles/${id}`);
  }

  async createVehicle(vehicleData: any) {
    return this.request<{ vehicle: any }>('/vehicles', {
      method: 'POST',
      body: JSON.stringify(vehicleData),
    });
  }

  async updateVehicle(id: string, vehicleData: any) {
    return this.request<{ vehicle: any }>(`/vehicles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(vehicleData),
    });
  }

  // Trips
  async getTrips() {
    return this.request<{ trips: any[] }>('/trips');
  }

  async getTrip(id: string) {
    return this.request<{ trip: any }>(`/trips/${id}`);
  }

  async createTrip(tripData: any) {
    return this.request<{ trip: any }>('/trips', {
      method: 'POST',
      body: JSON.stringify(tripData),
    });
  }

  // Routes
  async getRoutes() {
    return this.request<{ routes: any[] }>('/routes');
  }

  async getRoute(id: string) {
    return this.request<{ route: any }>(`/routes/${id}`);
  }

  // Drivers
  async getDrivers() {
    return this.request<{ drivers: any[] }>('/drivers');
  }

  async getDriver(id: string) {
    return this.request<{ driver: any }>(`/drivers/${id}`);
  }

  // Real-time data
  async getVehicleLocation(vehicleId: string) {
    return this.request<{ vehicleId: number; location: any }>(`/realtime/vehicles/${vehicleId}/location`);
  }

  async getTripETAs(tripId: string) {
    return this.request<{ tripId: number; etas: any[] }>(`/realtime/trips/${tripId}/etas`);
  }

  // Health check
  async healthCheck() {
    return this.request<{ status: string; services: any }>('/health');
  }
}

export const apiService = new ApiService();
export default apiService;

