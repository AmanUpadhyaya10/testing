import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Clock, Users, AlertTriangle } from "lucide-react";

const onTimeData = [
  { day: 'Mon', onTime: 85, delayed: 15 },
  { day: 'Tue', onTime: 92, delayed: 8 },
  { day: 'Wed', onTime: 78, delayed: 22 },
  { day: 'Thu', onTime: 88, delayed: 12 },
  { day: 'Fri', onTime: 95, delayed: 5 },
  { day: 'Sat', onTime: 90, delayed: 10 },
  { day: 'Sun', onTime: 87, delayed: 13 }
];

const passengerData = [
  { time: '6:00', passengers: 1200 },
  { time: '7:00', passengers: 2800 },
  { time: '8:00', passengers: 4200 },
  { time: '9:00', passengers: 3100 },
  { time: '10:00', passengers: 2200 },
  { time: '11:00', passengers: 1800 },
  { time: '12:00', passengers: 2500 },
  { time: '13:00', passengers: 2900 },
  { time: '14:00', passengers: 2100 },
  { time: '15:00', passengers: 2700 },
  { time: '16:00', passengers: 3400 },
  { time: '17:00', passengers: 4100 },
  { time: '18:00', passengers: 3800 }
];

const routePerformance = [
  { route: 'A1', value: 92, color: '#10b981' },
  { route: 'B2', value: 88, color: '#3b82f6' },
  { route: 'C3', value: 76, color: '#f59e0b' },
  { route: 'D4', value: 94, color: '#8b5cf6' },
  { route: 'E5', value: 82, color: '#ef4444' }
];

export function PerformanceMetrics() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Key Metrics */}
      <div className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <span className="text-sm text-muted-foreground">On-Time Rate</span>
            </div>
            <div className="mt-2">
              <span className="text-2xl">87%</span>
              <span className="text-sm text-green-500 ml-2">+2.3%</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-muted-foreground">Avg Delay</span>
            </div>
            <div className="mt-2">
              <span className="text-2xl">4.2</span>
              <span className="text-sm text-muted-foreground ml-1">min</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-purple-500" />
              <span className="text-sm text-muted-foreground">Daily Riders</span>
            </div>
            <div className="mt-2">
              <span className="text-2xl">32.4K</span>
              <span className="text-sm text-green-500 ml-2">+5.1%</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              <span className="text-sm text-muted-foreground">Incidents</span>
            </div>
            <div className="mt-2">
              <span className="text-2xl">3</span>
              <span className="text-sm text-red-500 ml-2">+1</span>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* On-Time Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Weekly On-Time Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={onTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="onTime" fill="#10b981" />
              <Bar dataKey="delayed" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      
      {/* Passenger Load */}
      <Card>
        <CardHeader>
          <CardTitle>Daily Passenger Load</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={passengerData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="passengers" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
      
      {/* Route Performance */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Route Performance (On-Time %)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  dataKey="value"
                  data={routePerformance}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ route, value }) => `${route}: ${value}%`}
                >
                  {routePerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="space-y-3">
              {routePerformance.map((route) => (
                <div key={route.route} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: route.color }}
                    />
                    <span>Route {route.route}</span>
                  </div>
                  <span>{route.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}