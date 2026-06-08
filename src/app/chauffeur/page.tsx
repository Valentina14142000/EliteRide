"use client"

import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { User, MapPin, Clock, MessageSquare, Briefcase, ChevronRight, CheckCircle2, Navigation2 } from "lucide-react";
import { chauffeurTripBriefingSummary, type ChauffeurTripBriefingSummaryOutput } from "@/ai/flows/chauffeur-trip-briefing-summary";
import { MOCK_TRIPS } from "@/lib/mock-data";

export default function ChauffeurPage() {
  const [isOnline, setIsOnline] = useState(true);
  const [briefing, setBriefing] = useState<string | null>(null);
  const [loadingBriefing, setLoadingBriefing] = useState(false);

  const activeTrip = MOCK_TRIPS[0];

  useEffect(() => {
    async function getBriefing() {
      setLoadingBriefing(true);
      try {
        const result = await chauffeurTripBriefingSummary({
          tripId: activeTrip.id,
          passengerName: activeTrip.clientName,
          pickupLocation: activeTrip.pickupLocation,
          dropoffLocation: activeTrip.dropoffLocation,
          pickupTime: "14:30 PM",
          passengerPreferences: "Maintain 72 degrees. Quiet ride requested. Business news on radio.",
          specialInstructions: "Meet passenger with name card at main entrance. Assist with two large suitcases.",
          vehicleType: "Mercedes S-Class"
        });
        setBriefing(result.briefingSummary);
      } catch (e) {
        setBriefing("Unable to generate briefing at this time. Please proceed with manual instructions.");
      } finally {
        setLoadingBriefing(false);
      }
    }
    getBriefing();
  }, [activeTrip]);

  return (
    <DashboardLayout>
      <div className="max-w-md mx-auto flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl font-headline font-bold">Command Center</h1>
            <p className="text-sm text-muted-foreground">Welcome back, Julian</p>
          </div>
          <div className="flex flex-col items-end gap-1">
             <div className="flex items-center gap-2">
               <span className={`text-[10px] font-bold tracking-widest ${isOnline ? 'text-green-500' : 'text-muted-foreground'}`}>
                 {isOnline ? 'ONLINE' : 'OFFLINE'}
               </span>
               <Switch checked={isOnline} onCheckedChange={setIsOnline} />
             </div>
          </div>
        </header>

        <Card className="glass-panel border-primary/20 bg-primary/5">
           <CardHeader className="pb-2">
              <div className="flex justify-between items-center mb-2">
                <Badge variant="outline" className="text-primary border-primary/30">Next Appointment</Badge>
                <div className="flex items-center text-primary gap-1">
                   <Clock className="w-3 h-3" />
                   <span className="text-xs font-mono font-bold">14:30 PM</span>
                </div>
              </div>
              <CardTitle className="font-headline text-xl flex items-center gap-2">
                {activeTrip.clientName} <User className="w-4 h-4 text-muted-foreground" />
              </CardTitle>
           </CardHeader>
           <CardContent className="space-y-4">
              <div className="space-y-3 relative pl-6">
                 <div className="absolute left-1.5 top-1 bottom-1 w-0.5 bg-border flex flex-col justify-between">
                   <div className="w-3 h-3 rounded-full bg-primary -ml-[5px]" />
                   <div className="w-3 h-3 rounded-full bg-muted -ml-[5px] border border-border" />
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Pickup</span>
                    <span className="text-sm">{activeTrip.pickupLocation}</span>
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Dropoff</span>
                    <span className="text-sm">{activeTrip.dropoffLocation}</span>
                 </div>
              </div>

              <div className="bg-background/80 p-4 rounded-xl border border-white/5 space-y-2">
                 <div className="flex items-center gap-2 text-xs font-bold text-primary mb-1">
                   <Navigation2 className="w-3 h-3" /> AI MISSION BRIEFING
                 </div>
                 {loadingBriefing ? (
                   <div className="flex items-center gap-2 text-muted-foreground animate-pulse text-xs italic">
                     <span className="w-2 h-2 rounded-full bg-primary" /> Synthesizing passenger history...
                   </div>
                 ) : (
                   <p className="text-xs leading-relaxed text-muted-foreground italic">
                     "{briefing}"
                   </p>
                 )}
              </div>

              <div className="flex gap-2">
                 <Button className="flex-1 bg-primary text-primary-foreground font-bold rounded-lg py-6">
                   START TRIP
                 </Button>
                 <Button variant="outline" className="w-12 h-12 p-0 flex items-center justify-center rounded-lg border-white/10">
                   <MessageSquare className="w-5 h-5" />
                 </Button>
              </div>
           </CardContent>
        </Card>

        <div className="space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground px-1">Upcoming Schedule</h3>
          {[
            { client: "Dr. Aris Thorne", type: "Corporate", time: "18:00" },
            { client: "Wedding Guest Block", type: "Event Shuttle", time: "20:30" }
          ].map((trip, i) => (
            <div key={i} className="flex items-center justify-between p-4 glass-panel rounded-xl group cursor-pointer hover:bg-secondary/50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  <Briefcase className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-bold">{trip.client}</p>
                  <p className="text-[10px] text-muted-foreground uppercase">{trip.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-mono text-primary font-bold">{trip.time}</span>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 mt-4">
           {[
             { label: 'Earning', val: '$452', sub: 'Today' },
             { label: 'Rating', val: '4.98', sub: 'Elite' },
             { label: 'Trips', val: '12', sub: 'Weekly' }
           ].map((stat, i) => (
             <div key={i} className="p-3 bg-secondary/20 rounded-xl border border-white/5 text-center">
               <p className="text-[10px] text-muted-foreground uppercase font-bold">{stat.label}</p>
               <p className="text-lg font-headline font-bold text-primary">{stat.val}</p>
               <p className="text-[10px] text-muted-foreground italic">{stat.sub}</p>
             </div>
           ))}
        </div>
      </div>
    </DashboardLayout>
  );
}