"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Car, Battery, MapPin, Signal } from "lucide-react";
import { FLEET_STATUS } from "@/lib/mock-data";

export default function FleetPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col h-full gap-6">
        <header className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col">
            <h1 className="text-4xl font-headline font-bold text-foreground">Fleet Logistics</h1>
            <p className="text-muted-foreground">Live telemetry and satellite tracking of all vehicles.</p>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
             <div className="relative flex-1 md:w-64">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
               <Input placeholder="Search driver or VIN..." className="pl-10 glass-panel" />
             </div>
             <div className="p-2 glass-panel rounded-lg cursor-pointer hover:bg-accent transition-colors">
               <Filter className="w-5 h-5" />
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-[600px]">
          <div className="lg:col-span-3 relative glass-panel rounded-2xl overflow-hidden border-none shadow-2xl">
             <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/full-map/1600/1200')] bg-cover bg-center grayscale opacity-30" />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
             
             {/* Simulated Map Markers */}
             {FLEET_STATUS.map((v, i) => (
                <div 
                  key={v.id} 
                  className="absolute animate-pulse cursor-pointer group"
                  style={{ top: `${20 + i * 15}%`, left: `${30 + i * 12}%` }}
                >
                  <div className="relative">
                    <div className="absolute -inset-2 bg-primary/20 rounded-full blur-sm group-hover:bg-primary/40 transition-all" />
                    <div className="relative w-8 h-8 bg-background border-2 border-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Car className="w-4 h-4 text-primary" />
                    </div>
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-32 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                      <Card className="glass-panel p-2 text-center text-[10px] font-bold">
                        {v.model}
                        <div className="flex items-center justify-center gap-1 mt-1 text-primary">
                          <Signal className="w-2 h-2" /> LIVE TRACKING
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
             ))}

             <div className="absolute bottom-6 left-6 p-4 glass-panel rounded-xl flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                  <span className="text-xs font-bold">12 Active</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500" />
                  <span className="text-xs font-bold">4 Idle</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-xs font-bold">2 Maintenance</span>
                </div>
             </div>
          </div>

          <aside className="space-y-4 overflow-y-auto no-scrollbar max-h-[700px]">
             <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground px-1">Telemetry Dashboard</h3>
             {FLEET_STATUS.map((v) => (
               <Card key={v.id} className="glass-panel border-white/5 hover:border-primary/30 transition-all cursor-pointer group">
                 <CardContent className="p-4 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-bold group-hover:text-primary transition-colors">{v.model}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">{v.type}</p>
                      </div>
                      <Badge variant={v.status === 'active' ? 'default' : 'secondary'} className="text-[10px]">
                        {v.status.toUpperCase()}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                         <Battery className={`w-3 h-3 ${v.battery < 30 ? 'text-red-500' : 'text-green-500'}`} />
                         <span className="text-xs font-mono">{v.battery}%</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <MapPin className="w-3 h-3 text-primary" />
                         <span className="text-xs font-mono truncate">40.71, -74.00</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/5">
                      <div className="w-full bg-secondary h-1 rounded-full overflow-hidden">
                        <div className="bg-primary h-full transition-all" style={{ width: `${v.battery}%` }} />
                      </div>
                    </div>
                 </CardContent>
               </Card>
             ))}
          </aside>
        </div>
      </div>
    </DashboardLayout>
  );
}