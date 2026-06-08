import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Car, Users, TrendingUp, Clock, ShieldCheck } from "lucide-react";
import { FLEET_STATUS } from "@/lib/mock-data";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-4xl font-headline font-bold text-foreground">Fleet Overview</h1>
          <p className="text-muted-foreground text-lg">Real-time performance and availability metrics.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Active Trips</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">+12% from last hour</p>
            </CardContent>
          </Card>
          <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Vehicles Online</CardTitle>
              <Car className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18/20</div>
              <p className="text-xs text-muted-foreground">90% fleet utilization</p>
            </CardContent>
          </Card>
          <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
              <Clock className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7</div>
              <p className="text-xs text-muted-foreground">Avg. wait time 4.2m</p>
            </CardContent>
          </Card>
          <Card className="glass-panel">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Customer Rating</CardTitle>
              <ShieldCheck className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.98</div>
              <p className="text-xs text-muted-foreground">Based on last 500 trips</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 glass-panel overflow-hidden border-none shadow-2xl relative h-[400px]">
             <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/elite-map/1200/800')] bg-cover bg-center grayscale opacity-20" />
             <div className="absolute inset-0 map-gradient" />
             <div className="relative p-6 flex flex-col h-full justify-between">
                <div>
                  <h3 className="text-2xl font-headline font-semibold mb-2">Live GPS Fleet View</h3>
                  <p className="text-muted-foreground max-w-md">Visualizing real-time vehicle positions across Manhattan and surrounding boroughs.</p>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
                  {FLEET_STATUS.map((v) => (
                    <div key={v.id} className="flex-shrink-0 bg-background/60 backdrop-blur-sm p-3 rounded-lg border border-white/5 flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${v.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-orange-500'}`} />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold">{v.model}</span>
                        <span className="text-[10px] text-muted-foreground uppercase">{v.type}</span>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
          </Card>

          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="font-headline">Recent Manifests</CardTitle>
              <CardDescription>Upcoming arrivals and high-priority bookings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: "S. Kennedy", flight: "BA117", time: "14:30", type: "Airport" },
                { name: "Goldman Sachs", flight: "-", time: "16:00", type: "Corporate" },
                { name: "V. Rossi", flight: "LH402", time: "17:15", type: "Airport" },
                { name: "Morgan Stanley", flight: "-", time: "18:30", type: "Corporate" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.type} {item.flight !== '-' && `• ${item.flight}`}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono text-primary">{item.time}</p>
                    <Badge variant="outline" className="text-[10px] py-0">En Route</Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}