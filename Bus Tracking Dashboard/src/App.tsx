import React from "react";
import { useState, useEffect } from "react";
import { BusCard } from "./components/BusCard";
import { RouteMap } from "./components/RouteMap";
import { StatusFilters } from "./components/StatusFilters";
import { PerformanceMetrics } from "./components/PerformanceMetrics";
import { DashboardHeader } from "./components/DashboardHeader";
import { JourneyPlanner } from "./components/JourneyPlanner";
import { SplashScreen } from "./components/SplashScreen";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { apiService } from "./services/api";
import { socketService } from "./services/socket";

interface Bus {
  id: string;
  registration_number: string;
  route: string;
  driver: string;
  status: 'on-time' | 'delayed' | 'early' | 'maintenance' | 'active' | 'inactive';
  passengers: number;
  capacity: number;
  currentStop: string;
  nextStop: string;
  eta: string;
  location: {
    lat: number;
    lng: number;
  };
  trip_id?: string;
  route_id?: string;
  driver_id?: string;
}

// Helper function to transform API data to Bus interface
const transformVehicleToBus = (vehicle: any, trip?: any, driver?: any, location?: any): Bus => {
  return {
    id: vehicle.id,
    registration_number: vehicle.registration_number,
    route: vehicle.route_name || 'Unknown',
    driver: driver?.name || 'Unknown Driver',
    status: trip?.status === 'active' ? 'active' : vehicle.status === 'maintenance' ? 'maintenance' : 'inactive',
    passengers: trip?.passenger_count || 0,
    capacity: vehicle.capacity || 40,
    currentStop: 'Current Location', // This would come from location data
    nextStop: 'Next Stop', // This would be calculated from route
    eta: 'N/A', // This would be calculated
    location: location ? { lat: location.latitude, lng: location.longitude } : { lat: 0, lng: 0 },
    trip_id: trip?.id,
    route_id: vehicle.assigned_route_id,
    driver_id: vehicle.assigned_driver_id
  };
};

export default function App() {
  const [buses, setBuses] = useState([] as Bus[]);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedRoute, setSelectedRoute] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [lastUpdated, setLastUpdated] = useState(new Date().toLocaleTimeString());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null as string | null);

  // Show splash screen initially
  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  // Fetch initial data
  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const [vehiclesResponse, tripsResponse, routesResponse] = await Promise.all([
        apiService.getVehicles(),
        apiService.getTrips(),
        apiService.getRoutes()
      ]);

      const vehicles = vehiclesResponse.vehicles;
      const trips = tripsResponse.trips;
      const routes = routesResponse.routes;

      // Create a map of routes for quick lookup
      const routeMap = new Map(routes.map(route => [route.id, route]));

      // Transform vehicles to buses
      const busesData = vehicles.map(vehicle => {
        const activeTrip = trips.find(trip => 
          trip.vehicle_id === vehicle.id && trip.status === 'active'
        );
        const route = routeMap.get(vehicle.assigned_route_id);
        
        return transformVehicleToBus(vehicle, activeTrip, null, null);
      });

      setBuses(busesData);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (err) {
      console.error('Error fetching data:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
      toast.error('Failed to load dashboard data');
    } finally {
      setIsLoading(false);
    }
  };

  // Initialize socket connection and data fetching
  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Connect to socket
        await socketService.connect();
        
        // Set up real-time listeners
        socketService.onVehicleLocationUpdate((data) => {
          setBuses(prevBuses => 
            prevBuses.map(bus => 
              bus.id === data.vehicleId 
                ? { 
                    ...bus, 
                    location: { lat: data.latitude, lng: data.longitude },
                    passengers: data.passengerCount || bus.passengers
                  }
                : bus
            )
          );
        });

        socketService.onETAUpdate((data) => {
          // Update ETA information for specific vehicle
          setBuses(prevBuses => 
            prevBuses.map(bus => 
              bus.id === data.vehicleId 
                ? { ...bus, eta: `${data.etas[0]?.eta || 'N/A'} min` }
                : bus
            )
          );
        });

        // Fetch initial data
        await fetchData();
      } catch (err) {
        console.error('Error initializing app:', err);
        setError('Failed to connect to server');
      }
    };

    initializeApp();

    // Cleanup on unmount
    return () => {
      socketService.removeAllListeners();
      socketService.disconnect();
    };
  }, []);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date().toLocaleTimeString());
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);

  // Filter buses based on selected criteria
  const filteredBuses = buses.filter(bus => {
    const matchesStatus = selectedStatus === 'all' || bus.status === selectedStatus;
    const matchesRoute = selectedRoute === 'all' || bus.route === selectedRoute;
    const matchesSearch = !searchTerm || 
      bus.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.driver.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.currentStop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bus.nextStop.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesRoute && matchesSearch;
  });

  // Calculate status counts
  const statusCounts = {
    all: buses.length,
    'on-time': buses.filter(b => b.status === 'on-time').length,
    delayed: buses.filter(b => b.status === 'delayed').length,
    early: buses.filter(b => b.status === 'early').length,
    maintenance: buses.filter(b => b.status === 'maintenance').length
  };

  // Get unique routes
  const routes = Array.from(new Set<string>(buses.map(bus => bus.route))).sort();

  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await fetchData();
      toast.success("Dashboard data refreshed successfully");
    } catch (err) {
      toast.error("Failed to refresh data");
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleTrackBus = (busId: string) => {
    const bus = buses.find(b => b.id === busId);
    if (bus) {
      toast.info(`Now tracking ${bus.id} on Route ${bus.route}`);
    }
  };

  // Show splash screen
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Connection Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={fetchData}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen bg-gray-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <DashboardHeader 
        lastUpdated={lastUpdated}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />
      
      <main className="p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <StatusFilters
            selectedStatus={selectedStatus}
            selectedRoute={selectedRoute}
            searchTerm={searchTerm}
            onStatusChange={setSelectedStatus}
            onRouteChange={setSelectedRoute}
            onSearchChange={setSearchTerm}
            statusCounts={statusCounts}
            routes={routes}
          />

          <Tabs defaultValue="journey" className="space-y-6">
            <TabsList>
              <TabsTrigger value="journey">Plan Journey</TabsTrigger>
              <TabsTrigger value="fleet">Fleet Overview</TabsTrigger>
              <TabsTrigger value="map">Live Map</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>
            
            <TabsContent value="journey" className="space-y-6">
              <JourneyPlanner buses={filteredBuses} />
            </TabsContent>
            
            <TabsContent value="fleet" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredBuses.length > 0 ? (
                  filteredBuses.map(bus => (
                    <div key={bus.id}>
                      <BusCard
                        bus={bus}
                        onTrack={handleTrackBus}
                      />
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-12 text-muted-foreground">
                    No buses match the current filters
                  </div>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="map" className="space-y-6">
              <RouteMap buses={filteredBuses} selectedRoute={selectedRoute !== 'all' ? selectedRoute : undefined} />
            </TabsContent>
            
            <TabsContent value="analytics" className="space-y-6">
              <PerformanceMetrics />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </motion.div>
  );
}