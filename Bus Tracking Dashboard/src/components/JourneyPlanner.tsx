import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { MapPin, ArrowRight, Clock, Users, Navigation, RotateCcw } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface Route {
  id: string;
  busRoute: string;
  from: string;
  to: string;
  duration: string;
  transfers: number;
  nextDeparture: string;
  frequency: string;
  fare: string;
  stops: string[];
}

interface JourneyPlannerProps {
  buses: Array<{
    id: string;
    route: string;
    status: 'on-time' | 'delayed' | 'early' | 'maintenance';
    currentStop: string;
    nextStop: string;
    eta: string;
  }>;
}

// Mock bus stops data
const busStops = [
  "Central Station", "Oak Street", "Pine Avenue", "Mall Plaza", "University", 
  "Library Corner", "Beach Road", "Harbor View", "School District", "Sports Complex",
  "City Hall", "Market Square", "Hospital", "Airport", "Tech Park", "Residential Area"
];

// Mock route suggestions
const mockRoutes: Route[] = [
  {
    id: "route-1",
    busRoute: "A1",
    from: "Central Station",
    to: "University",
    duration: "25 min",
    transfers: 0,
    nextDeparture: "5 min",
    frequency: "Every 10 min",
    fare: "₹15",
    stops: ["Central Station", "Oak Street", "Pine Avenue", "Mall Plaza", "University"]
  },
  {
    id: "route-2", 
    busRoute: "B2 → C3",
    from: "Central Station",
    to: "University",
    duration: "32 min",
    transfers: 1,
    nextDeparture: "3 min",
    frequency: "Every 12 min",
    fare: "₹20",
    stops: ["Central Station", "School District", "Sports Complex", "Library Corner", "University"]
  },
  {
    id: "route-3",
    busRoute: "A1 → D4",
    from: "Central Station", 
    to: "University",
    duration: "28 min",
    transfers: 1,
    nextDeparture: "8 min",
    frequency: "Every 15 min",
    fare: "₹18",
    stops: ["Central Station", "Oak Street", "Beach Road", "Harbor View", "University"]
  }
];

export function JourneyPlanner({ buses }: JourneyPlannerProps) {
  const [fromLocation, setFromLocation] = useState("");
  const [toLocation, setToLocation] = useState("");
  const [routes, setRoutes] = useState<Route[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState<'from' | 'to' | null>(null);

  const handleSearch = async () => {
    if (!fromLocation.trim() || !toLocation.trim()) {
      toast.error("Please enter both origin and destination");
      return;
    }

    if (fromLocation.toLowerCase() === toLocation.toLowerCase()) {
      toast.error("Origin and destination cannot be the same");
      return;
    }

    setIsSearching(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Filter routes that contain both from and to locations
    const relevantRoutes = mockRoutes.filter(route => 
      route.stops.some(stop => stop.toLowerCase().includes(fromLocation.toLowerCase())) &&
      route.stops.some(stop => stop.toLowerCase().includes(toLocation.toLowerCase()))
    );
    
    setRoutes(relevantRoutes);
    setIsSearching(false);
    
    if (relevantRoutes.length === 0) {
      toast.info("No direct routes found. Showing alternative options.");
      setRoutes(mockRoutes); // Show all routes as alternatives
    } else {
      toast.success(`Found ${relevantRoutes.length} route(s) for your journey`);
    }
  };

  const handleSwapLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
  };

  const filteredStops = (query: string) => 
    busStops.filter(stop => 
      stop.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5);

  const handleStopSelect = (stop: string, type: 'from' | 'to') => {
    if (type === 'from') {
      setFromLocation(stop);
    } else {
      setToLocation(stop);
    }
    setShowSuggestions(null);
  };

  return (
    <div className="space-y-6">
      {/* Journey Search Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5" />
            Plan Your Journey
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* From Location */}
            <div className="space-y-2 relative">
              <Label htmlFor="from">From</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="from"
                  placeholder="Enter starting point"
                  value={fromLocation}
                  onChange={(e) => {
                    setFromLocation(e.target.value);
                    setShowSuggestions(e.target.value ? 'from' : null);
                  }}
                  onFocus={() => fromLocation && setShowSuggestions('from')}
                  className="pl-10"
                />
              </div>
              {showSuggestions === 'from' && fromLocation && (
                <div className="absolute z-10 w-full bg-white border rounded-md shadow-lg mt-1">
                  {filteredStops(fromLocation).map((stop) => (
                    <button
                      key={stop}
                      onClick={() => handleStopSelect(stop, 'from')}
                      className="w-full text-left px-3 py-2 hover:bg-gray-100 first:rounded-t-md last:rounded-b-md"
                    >
                      {stop}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* To Location */}
            <div className="space-y-2 relative">
              <Label htmlFor="to">To</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="to"
                  placeholder="Enter destination"
                  value={toLocation}
                  onChange={(e) => {
                    setToLocation(e.target.value);
                    setShowSuggestions(e.target.value ? 'to' : null);
                  }}
                  onFocus={() => toLocation && setShowSuggestions('to')}
                  className="pl-10"
                />
              </div>
              {showSuggestions === 'to' && toLocation && (
                <div className="absolute z-10 w-full bg-white border rounded-md shadow-lg mt-1">
                  {filteredStops(toLocation).map((stop) => (
                    <button
                      key={stop}
                      onClick={() => handleStopSelect(stop, 'to')}
                      className="w-full text-left px-3 py-2 hover:bg-gray-100 first:rounded-t-md last:rounded-b-md"
                    >
                      {stop}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={handleSearch}
              disabled={isSearching}
              className="flex-1"
            >
              {isSearching ? "Searching..." : "Find Routes"}
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleSwapLocations}
              disabled={!fromLocation && !toLocation}
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Route Results */}
      {routes.length > 0 && (
        <div className="space-y-4">
          <h3>Available Routes</h3>
          {routes.map((route) => (
            <Card key={route.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    {/* Route Header */}
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="px-3 py-1">
                        {route.busRoute}
                      </Badge>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{route.duration}</span>
                      </div>
                      {route.transfers > 0 && (
                        <Badge variant="secondary">
                          {route.transfers} transfer{route.transfers > 1 ? 's' : ''}
                        </Badge>
                      )}
                    </div>

                    {/* Route Path */}
                    <div className="flex items-center gap-2 text-sm">
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded">
                        {route.from}
                      </span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                        {route.to}
                      </span>
                    </div>

                    {/* Timing & Frequency */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Next: {route.nextDeparture}</span>
                      <Separator orientation="vertical" className="h-4" />
                      <span>{route.frequency}</span>
                      <Separator orientation="vertical" className="h-4" />
                      <span>Fare: {route.fare}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                    <Button size="sm">
                      Track Bus
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Quick Suggestions */}
      <Card>
        <CardHeader>
          <CardTitle>Popular Routes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { from: "Central Station", to: "University", route: "A1" },
              { from: "Airport", to: "City Hall", route: "B2" },
              { from: "Hospital", to: "Mall Plaza", route: "C3" },
              { from: "Tech Park", to: "Beach Road", route: "D4" },
              { from: "Market Square", to: "Sports Complex", route: "B2" },
              { from: "Residential Area", to: "Central Station", route: "A1" }
            ].map((suggestion, index) => (
              <button
                key={index}
                onClick={() => {
                  setFromLocation(suggestion.from);
                  setToLocation(suggestion.to);
                }}
                className="p-3 text-left border rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <div>{suggestion.from}</div>
                    <ArrowRight className="h-3 w-3 text-muted-foreground my-1" />
                    <div>{suggestion.to}</div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {suggestion.route}
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}