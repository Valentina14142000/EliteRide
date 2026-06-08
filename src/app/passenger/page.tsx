"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MessageSquare, Phone, MapPin, Share2, CreditCard } from "lucide-react";
import { MOCK_DRIVERS } from "@/lib/mock-data";

export default function PassengerPage() {
  const chauffeur = MOCK_DRIVERS[0];

  return (
    <DashboardLayout>
      <div className="max-w-md mx-auto flex flex-col gap-6">
        <header className="flex items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-2xl font-headline font-bold">My Journey</h1>
            <p className="text-sm text-muted-foreground">Arriving in 8 minutes</p>
          </div>
          <Button variant="ghost" size="icon">
            <Share2 className="w-5 h-5" />
          </Button>
        </header>

        <div className="relative h-64 glass-panel rounded-2xl overflow-hidden border-none shadow-2xl">
           <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/passenger-track/800/600')] bg-cover bg-center grayscale" />
           <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
           
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
             <div className="relative">
               <div className="absolute -inset-8 bg-primary/20 rounded-full animate-ping" />
               <div className="relative w-12 h-12 bg-background border-2 border-primary rounded-full flex items-center justify-center">
                 <MapPin className="w-6 h-6 text-primary fill-primary" />
               </div>
             </div>
           </div>
           
           <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="bg-background/80 backdrop-blur-md p-2 rounded-lg border border-white/5 flex items-center gap-2">
                <span className="text-[10px] font-bold">ETA</span>
                <span className="text-sm font-mono text-primary font-bold">14:42</span>
              </div>
              <div className="bg-background/80 backdrop-blur-md p-2 rounded-lg border border-white/5 flex items-center gap-2">
                <span className="text-[10px] font-bold">SPEED</span>
                <span className="text-sm font-mono text-primary font-bold">24 MPH</span>
              </div>
           </div>
        </div>

        <Card className="glass-panel border-primary/20 bg-card">
           <CardHeader className="flex flex-row items-center gap-4 space-y-0">
             <Avatar className="w-16 h-16 border-2 border-primary">
                <AvatarImage src={`https://picsum.photos/seed/${chauffeur.id}/100/100`} />
                <AvatarFallback>JS</AvatarFallback>
             </Avatar>
             <div className="flex-1">
                <div className="flex items-center justify-between">
                   <CardTitle className="font-headline text-lg">{chauffeur.name}</CardTitle>
                   <div className="flex items-center gap-1 text-primary">
                      <Star className="w-3 h-3 fill-primary" />
                      <span className="text-xs font-bold">4.9</span>
                   </div>
                </div>
                <p className="text-xs text-muted-foreground mb-2 italic">EliteRide Gold Certified Chauffeur</p>
                <div className="flex gap-2">
                   <Button variant="secondary" size="sm" className="h-8 rounded-full flex-1">
                      <MessageSquare className="w-3 h-3 mr-2" /> Message
                   </Button>
                   <Button variant="secondary" size="sm" className="h-8 rounded-full flex-1">
                      <Phone className="w-3 h-3 mr-2" /> Call
                   </Button>
                </div>
             </div>
           </CardHeader>
           <CardContent className="pt-0 space-y-4">
              <div className="p-3 bg-secondary/30 rounded-lg flex items-center justify-between border border-white/5">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-background flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex flex-col">
                       <span className="text-[10px] text-muted-foreground uppercase font-bold">Vehicle Details</span>
                       <span className="text-sm font-bold">{chauffeur.vehicleType}</span>
                    </div>
                 </div>
                 <Badge variant="outline" className="border-primary/20 text-primary">NY L74X</Badge>
              </div>

              <div className="space-y-3">
                 <div className="flex justify-between items-center px-1">
                    <span className="text-xs font-bold text-muted-foreground uppercase">Estimated Total</span>
                    <span className="text-lg font-headline font-bold text-primary">$124.50</span>
                 </div>
                 <Button className="w-full bg-primary text-primary-foreground font-bold h-12 rounded-xl">
                   VIEW TRIP RECEIPT
                 </Button>
              </div>
           </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}