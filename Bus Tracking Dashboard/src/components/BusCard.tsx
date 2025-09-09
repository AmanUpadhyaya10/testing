import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Clock, MapPin, Users, AlertTriangle } from "lucide-react";

interface Bus {
  id: string;
  route: string;
  driver: string;
  status: 'on-time' | 'delayed' | 'early' | 'maintenance';
  passengers: number;
  capacity: number;
  currentStop: string;
  nextStop: string;
  eta: string;
  location: {
    lat: number;
    lng: number;
  };
}

interface BusCardProps {
  bus: Bus;
  onTrack: (busId: string) => void;
}

const statusColors = {
  'on-time': 'bg-green-500',
  'delayed': 'bg-red-500',
  'early': 'bg-blue-500',
  'maintenance': 'bg-gray-500'
};

const statusLabels = {
  'on-time': 'On Time',
  'delayed': 'Delayed',
  'early': 'Early',
  'maintenance': 'Maintenance'
};

export function BusCard({ bus, onTrack }: BusCardProps) {
  const occupancyPercentage = (bus.passengers / bus.capacity) * 100;
  
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              Route {bus.route}
              <Badge 
                variant="secondary" 
                className={`${statusColors[bus.status]} text-white`}
              >
                {statusLabels[bus.status]}
              </Badge>
            </CardTitle>
            <p className="text-muted-foreground mt-1">Driver: {bus.driver}</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => onTrack(bus.id)}>
            Track
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span>Current: {bus.currentStop}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span>Next: {bus.nextStop} (ETA: {bus.eta})</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <Users className="h-4 w-4 text-muted-foreground" />
          <span>{bus.passengers}/{bus.capacity} passengers</span>
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${
                occupancyPercentage > 80 ? 'bg-red-500' : 
                occupancyPercentage > 60 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${occupancyPercentage}%` }}
            />
          </div>
        </div>
        
        {bus.status === 'delayed' && (
          <div className="flex items-center gap-2 text-sm text-red-600">
            <AlertTriangle className="h-4 w-4" />
            <span>15 minutes behind schedule</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}