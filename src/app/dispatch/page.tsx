"use client"

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Route, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { MOCK_DRIVERS, MOCK_TRIPS } from "@/lib/mock-data";
import { intelligentDispatchSuggestion, type IntelligentDispatchSuggestionOutput } from "@/ai/flows/intelligent-dispatch-suggestion";
import { useToast } from "@/hooks/use-toast";

export default function DispatchPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IntelligentDispatchSuggestionOutput | null>(null);
  const { toast } = useToast();

  const handleRunDispatch = async () => {
    setLoading(true);
    try {
      const output = await intelligentDispatchSuggestion({
        drivers: MOCK_DRIVERS,
        trips: MOCK_TRIPS,
        trafficConditions: "Heavy congestion around Midtown and Holland Tunnel. Typical delays for JFK approach.",
      });
      setResult(output);
      toast({
        title: "Dispatch Optimized",
        description: "AI has successfully paired drivers with pending trips.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Dispatch Failed",
        description: "An error occurred while calculating optimal routes.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-headline font-bold text-foreground flex items-center gap-3">
              Intelligent Dispatch <Zap className="w-8 h-8 text-primary fill-primary/20" />
            </h1>
            <p className="text-muted-foreground text-lg">AI-powered reasoning engine for logistics optimization.</p>
          </div>
          <Button 
            size="lg" 
            onClick={handleRunDispatch} 
            disabled={loading}
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold h-14 px-8 rounded-xl shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Zap className="w-5 h-5 mr-2" />}
            RUN OPTIMIZATION
          </Button>
        </header>

        {!result && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="glass-panel border-dashed">
              <CardHeader>
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-400" /> Pending Trips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {MOCK_TRIPS.map(trip => (
                  <div key={trip.id} className="p-3 bg-secondary/50 rounded-lg border border-white/5">
                    <div className="flex justify-between items-start">
                      <span className="text-sm font-bold">{trip.clientName}</span>
                      <Badge variant={trip.priority === 'high' ? 'destructive' : 'secondary'} className="text-[10px]">{trip.priority.toUpperCase()}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate mt-1">{trip.pickupLocation} → {trip.dropoffLocation}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="glass-panel border-dashed">
              <CardHeader>
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" /> Available Drivers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {MOCK_DRIVERS.filter(d => d.availabilityStatus === 'available').map(driver => (
                  <div key={driver.id} className="p-3 bg-secondary/50 rounded-lg border border-white/5">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">{driver.name}</span>
                      <span className="text-[10px] font-mono text-muted-foreground">{driver.vehicleType}</span>
                    </div>
                    <p className="text-xs text-primary mt-1">Ready for assignment</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <div className="text-center">
              <h3 className="text-xl font-headline font-semibold">AI is reasoning...</h3>
              <p className="text-muted-foreground">Evaluating traffic, priorities, and proximity.</p>
            </div>
          </div>
        )}

        {result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-headline font-bold px-1">Optimized Pairings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.suggestions.map((suggestion, idx) => {
                const trip = MOCK_TRIPS.find(t => t.id === suggestion.tripId);
                const driver = MOCK_DRIVERS.find(d => d.id === suggestion.driverId);
                return (
                  <Card key={idx} className="glass-panel overflow-hidden border-primary/20">
                    <div className="bg-primary/5 p-4 border-b border-white/5 flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <Route className="w-5 h-5 text-primary" />
                        <span className="font-bold text-sm">OPTIMAL ASSIGNMENT</span>
                      </div>
                      <Badge className="bg-primary text-primary-foreground">{suggestion.estimatedTravelTimeMinutes}m ETA</Badge>
                    </div>
                    <CardContent className="p-6 space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Passenger</p>
                          <p className="font-headline text-lg font-semibold">{trip?.clientName}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Chauffeur</p>
                          <p className="font-headline text-lg font-semibold text-primary">{driver?.name}</p>
                        </div>
                      </div>
                      
                      <div className="p-3 bg-secondary/50 rounded-lg text-sm border border-white/5">
                        <p className="font-bold mb-1 text-xs text-muted-foreground uppercase">Route Strategy</p>
                        <p className="text-foreground leading-relaxed">{suggestion.estimatedRouteDescription}</p>
                      </div>

                      <div className="p-3 bg-primary/5 rounded-lg text-sm border border-primary/10 italic text-muted-foreground">
                        "{suggestion.justification}"
                      </div>

                      <Button className="w-full bg-foreground text-background hover:bg-foreground/90 font-bold uppercase tracking-tighter">
                        DISPATCH NOW
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {result.unassignedTrips.length > 0 && (
              <Card className="glass-panel border-destructive/20 bg-destructive/5">
                <CardHeader>
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-destructive" /> Attention Required
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    The following trips could not be automatically assigned due to resource constraints:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {result.unassignedTrips.map(id => (
                      <Badge key={id} variant="outline" className="border-destructive/50 text-destructive">{id}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}