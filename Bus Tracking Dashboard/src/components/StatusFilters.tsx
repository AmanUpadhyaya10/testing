import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Search, Filter } from "lucide-react";

interface StatusFiltersProps {
  selectedStatus: string;
  selectedRoute: string;
  searchTerm: string;
  onStatusChange: (status: string) => void;
  onRouteChange: (route: string) => void;
  onSearchChange: (term: string) => void;
  statusCounts: {
    all: number;
    'on-time': number;
    delayed: number;
    early: number;
    maintenance: number;
  };
  routes: string[];
}

export function StatusFilters({
  selectedStatus,
  selectedRoute,
  searchTerm,
  onStatusChange,
  onRouteChange,
  onSearchChange,
  statusCounts,
  routes
}: StatusFiltersProps) {
  const statusOptions = [
    { value: 'all', label: 'All Buses', count: statusCounts.all },
    { value: 'on-time', label: 'On Time', count: statusCounts['on-time'] },
    { value: 'delayed', label: 'Delayed', count: statusCounts.delayed },
    { value: 'early', label: 'Early', count: statusCounts.early },
    { value: 'maintenance', label: 'Maintenance', count: statusCounts.maintenance }
  ];

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by bus ID, driver, or stop..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10"
            />
          </div>
          
          {/* Route Filter */}
          <div className="min-w-40">
            <Select value={selectedRoute} onValueChange={onRouteChange}>
              <SelectTrigger>
                <SelectValue placeholder="All Routes" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Routes</SelectItem>
                {routes.map(route => (
                  <SelectItem key={route} value={route}>
                    Route {route}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Clear Filters */}
          {(selectedStatus !== 'all' || selectedRoute !== 'all' || searchTerm) && (
            <Button 
              variant="outline" 
              onClick={() => {
                onStatusChange('all');
                onRouteChange('all');
                onSearchChange('');
              }}
            >
              Clear Filters
            </Button>
          )}
        </div>
        
        {/* Status Buttons */}
        <div className="flex flex-wrap gap-2 mt-4">
          {statusOptions.map(option => (
            <Button
              key={option.value}
              variant={selectedStatus === option.value ? "default" : "outline"}
              size="sm"
              onClick={() => onStatusChange(option.value)}
              className="flex items-center gap-2"
            >
              {option.label}
              <Badge variant="secondary" className="ml-1">
                {option.count}
              </Badge>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}