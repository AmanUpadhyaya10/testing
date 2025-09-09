import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { MapPin, Navigation } from "lucide-react";

interface Bus {
  id: string;
  route: string;
  status: 'on-time' | 'delayed' | 'early' | 'maintenance';
  location: {
    lat: number;
    lng: number;
  };
}

interface RouteMapProps {
  buses: Bus[];
  selectedRoute?: string;
}

const statusColors = {
  'on-time': '#10b981',
  'delayed': '#ef4444',
  'early': '#3b82f6',
  'maintenance': '#6b7280'
};

export function RouteMap({ buses, selectedRoute }: RouteMapProps) {
  const filteredBuses = selectedRoute 
    ? buses.filter(bus => bus.route === selectedRoute)
    : buses;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Navigation className="h-5 w-5" />
          Live Bus Tracking
          {selectedRoute && (
            <Badge variant="outline">Route {selectedRoute}</Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent>
        <div className="bg-gray-100 rounded-lg p-4 h-80 relative overflow-hidden">
          {/* Simulated map background with roads */}
          <div className="absolute inset-0">
            <svg className="w-full h-full" viewBox="0 0 400 320">
              {/* Main roads */}
              <line x1="50" y1="160" x2="350" y2="160" stroke="#d1d5db" strokeWidth="8"/>
              <line x1="200" y1="50" x2="200" y2="270" stroke="#d1d5db" strokeWidth="6"/>
              <line x1="120" y1="100" x2="280" y2="220" stroke="#e5e7eb" strokeWidth="4"/>
              
              {/* Bus stops */}
              <circle cx="80" cy="160" r="4" fill="#374151"/>
              <circle cx="150" cy="160" r="4" fill="#374151"/>
              <circle cx="250" cy="160" r="4" fill="#374151"/>
              <circle cx="320" cy="160" r="4" fill="#374151"/>
              <circle cx="200" cy="100" r="4" fill="#374151"/>
              <circle cx="200" cy="220" r="4" fill="#374151"/>
            </svg>
          </div>
          
          {/* Bus markers */}
          {filteredBuses.map((bus, index) => (
            <div
              key={bus.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
              style={{
                left: `${Math.min(Math.max(bus.location.lng * 10 + 100, 20), 380)}px`,
                top: `${Math.min(Math.max(bus.location.lat * 10 + 100, 20), 300)}px`
              }}
            >
              <div className="relative">
                <MapPin 
                  className="h-6 w-6" 
                  style={{ color: statusColors[bus.status] }}
                  fill="currentColor"
                />
                <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-white px-1 py-0.5 rounded text-xs whitespace-nowrap shadow-lg">
                  Route {bus.route}
                </span>
              </div>
            </div>
          ))}
          
          {filteredBuses.length === 0 && (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              No buses to display
            </div>
          )}
        </div>
        
        <div className="mt-4 flex flex-wrap gap-4">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span>On Time</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span>Delayed</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span>Early</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
            <span>Maintenance</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}