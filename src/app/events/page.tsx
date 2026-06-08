"use client"

import { useState } from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CalendarDays, Users, MapPin, Sparkles, Loader2, Car, ClipboardList } from "lucide-react";
import { eventTransportationPlanGenerator, type EventTransportationPlanOutput } from "@/ai/flows/event-transportation-plan-generator";
import { useToast } from "@/hooks/use-toast";

export default function EventsPage() {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<EventTransportationPlanOutput | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    attendeeCount: 150,
    eventDetails: "Annual Tech Leadership Summit for Fortune 500 executives. High security requirements and luxury expectations.",
    venueDetails: "Main event at The Pierre Hotel. VIP dinner at Eleven Madison Park (3 miles distance).",
    scheduleDetails: "Arrivals from 8AM to 11AM. Dinner shuttle starting at 6:30PM. Return to hotel by 11PM.",
  });

  const generatePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const output = await eventTransportationPlanGenerator(formData);
      setPlan(output);
      toast({
        title: "Logistics Plan Generated",
        description: "AI has structured the multi-vehicle event schedule.",
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Planning Error",
        description: "Failed to generate transportation logistics.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        <header className="flex flex-col gap-2">
          <h1 className="text-4xl font-headline font-bold text-foreground">Corporate & Event Suite</h1>
          <p className="text-muted-foreground text-lg">Orchestrate large-scale transportation with AI precision.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="font-headline">Event Specifications</CardTitle>
              <CardDescription>Enter logistical requirements for the event planner.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={generatePlan} className="space-y-6">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" /> Attendee Count
                  </Label>
                  <Input 
                    type="number" 
                    value={formData.attendeeCount} 
                    onChange={e => setFormData({...formData, attendeeCount: parseInt(e.target.value)})}
                    className="glass-panel"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-primary" /> Event Purpose & Details
                  </Label>
                  <Textarea 
                    value={formData.eventDetails} 
                    onChange={e => setFormData({...formData, eventDetails: e.target.value})}
                    placeholder="E.g. Wedding at Vineyard, 50 people requiring shuttle..."
                    className="min-h-[100px] glass-panel"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> Venue Locations
                  </Label>
                  <Textarea 
                    value={formData.venueDetails} 
                    onChange={e => setFormData({...formData, venueDetails: e.target.value})}
                    placeholder="Enter venue names and addresses..."
                    className="min-h-[80px] glass-panel"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-primary" /> Timing & Schedule
                  </Label>
                  <Textarea 
                    value={formData.scheduleDetails} 
                    onChange={e => setFormData({...formData, scheduleDetails: e.target.value})}
                    placeholder="Pick-up windows, drop-off times..."
                    className="min-h-[80px] glass-panel"
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={loading}
                  className="w-full h-12 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl"
                >
                  {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Sparkles className="w-5 h-5 mr-2" />}
                  GENERATE LOGISTICS PLAN
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {!plan && !loading && (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-secondary/20 rounded-2xl border border-dashed border-white/10">
                <CalendarDays className="w-16 h-16 text-muted-foreground/30 mb-4" />
                <h3 className="text-xl font-headline font-semibold text-muted-foreground">Ready to Plan</h3>
                <p className="text-sm text-muted-foreground max-w-xs mt-2">Fill out the form to generate a comprehensive transportation orchestration strategy.</p>
              </div>
            )}

            {loading && (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center bg-secondary/20 rounded-2xl border border-white/10">
                <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                <h3 className="text-xl font-headline font-semibold">Architecting Logistics...</h3>
                <p className="text-sm text-muted-foreground max-w-xs mt-2">Allocating fleet resources and optimizing timelines based on attendee density.</p>
              </div>
            )}

            {plan && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <Card className="glass-panel border-primary/20 shadow-2xl">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl text-primary">AI Strategy Result</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Allocated Fleet</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries(plan.vehicleQuantities).map(([type, qty]) => (
                          <div key={type} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg border border-white/5">
                            <div className="flex items-center gap-3">
                              <Car className="w-4 h-4 text-primary" />
                              <span className="text-sm font-semibold capitalize">{type}</span>
                            </div>
                            <span className="font-mono text-primary font-bold">x{qty}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-background/50 rounded-xl border border-white/5">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Preliminary Schedule</h4>
                      <div className="text-sm leading-relaxed whitespace-pre-line text-foreground/90 font-body italic">
                        {plan.preliminarySchedule}
                      </div>
                    </div>

                    <div className="p-4 bg-primary/5 rounded-xl border border-primary/10">
                      <h4 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">Planner Considerations</h4>
                      <p className="text-sm text-muted-foreground italic">
                        {plan.notes}
                      </p>
                    </div>

                    <Button variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary/10">
                      EXPORT AS MANIFEST (PDF)
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}