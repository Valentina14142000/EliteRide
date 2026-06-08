"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CreditCard, DollarSign, ArrowUpRight, ArrowDownLeft, Globe, Briefcase } from "lucide-react";

export default function PaymentsPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        <header className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col">
            <h1 className="text-4xl font-headline font-bold text-foreground">Global Payments</h1>
            <p className="text-muted-foreground">Multi-currency settlement and gratuity management.</p>
          </div>
          <Button className="bg-primary text-primary-foreground font-bold px-8 h-12 rounded-xl">
            WITHDRAW BALANCE
          </Button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <Card className="glass-panel border-primary/20 bg-primary/5">
             <CardHeader className="pb-2">
                <CardDescription className="text-xs uppercase font-bold tracking-widest">Total Revenue (Monthly)</CardDescription>
                <CardTitle className="text-3xl font-headline font-bold">$142,504.00</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="flex items-center gap-1 text-green-500 text-sm font-bold">
                  <ArrowUpRight className="w-4 h-4" /> +14.2%
                </div>
             </CardContent>
           </Card>
           <Card className="glass-panel">
             <CardHeader className="pb-2">
                <CardDescription className="text-xs uppercase font-bold tracking-widest">Pending Payouts</CardDescription>
                <CardTitle className="text-3xl font-headline font-bold">$12,840.12</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="flex items-center gap-1 text-muted-foreground text-sm font-bold">
                  Next batch: Tomorrow
                </div>
             </CardContent>
           </Card>
           <Card className="glass-panel">
             <CardHeader className="pb-2">
                <CardDescription className="text-xs uppercase font-bold tracking-widest">Active Currencies</CardDescription>
                <CardTitle className="text-3xl font-headline font-bold">12</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="flex items-center gap-2 text-primary text-sm font-bold">
                  <Globe className="w-4 h-4" /> USD, EUR, GBP, AED...
                </div>
             </CardContent>
           </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <Card className="lg:col-span-2 glass-panel">
             <CardHeader>
                <CardTitle className="font-headline">Transaction Ledger</CardTitle>
                <CardDescription>Real-time booking and gratuity processing.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
                {[
                  { ref: "#BK-9021", client: "Goldman Sachs", amount: "$1,240.00", status: "Completed", type: "Corporate" },
                  { ref: "#BK-9022", client: "Private Client (L.V.)", amount: "$350.00", status: "Processing", type: "Airport" },
                  { ref: "#BK-9023", client: "The Pierre Wedding", amount: "$4,800.00", status: "Completed", type: "Event" },
                  { ref: "#BK-9024", client: "Morgan Stanley", amount: "$980.00", status: "Completed", type: "Corporate" },
                  { ref: "#BK-9025", client: "Private Client (J.S.)", amount: "$220.00", status: "Failed", type: "Airport" },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-secondary/20 rounded-xl border border-white/5">
                     <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.status === 'Completed' ? 'bg-green-500/10 text-green-500' : tx.status === 'Processing' ? 'bg-orange-500/10 text-orange-500' : 'bg-red-500/10 text-red-500'}`}>
                           {tx.status === 'Completed' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                        </div>
                        <div>
                           <p className="text-sm font-bold">{tx.client}</p>
                           <p className="text-xs text-muted-foreground">{tx.ref} • {tx.type}</p>
                        </div>
                     </div>
                     <div className="text-right">
                        <p className="text-sm font-mono font-bold text-foreground">{tx.amount}</p>
                        <Badge variant="outline" className={`text-[10px] ${tx.status === 'Completed' ? 'border-green-500/30 text-green-500' : tx.status === 'Processing' ? 'border-orange-500/30 text-orange-500' : 'border-red-500/30 text-red-500'}`}>
                           {tx.status}
                        </Badge>
                     </div>
                  </div>
                ))}
             </CardContent>
           </Card>

           <Card className="glass-panel">
             <CardHeader>
                <CardTitle className="font-headline">Subscription Tiers</CardTitle>
                <CardDescription>Enterprise and VIP service levels.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-6">
                <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                   <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                         <CrownIcon className="w-5 h-5 text-primary" />
                         <span className="font-bold text-sm">ELITE PARTNER</span>
                      </div>
                      <Badge className="bg-primary text-primary-foreground">ACTIVE</Badge>
                   </div>
                   <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                     You are currently on the Enterprise Marketplace tier. Enjoy 0% commission on the first $50k monthly.
                   </p>
                   <Button variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary/10">
                     UPGRADE PLAN
                   </Button>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Marketplace Fees</h4>
                  <div className="flex justify-between text-sm italic">
                    <span className="text-muted-foreground">Platform Fee</span>
                    <span>2.5%</span>
                  </div>
                  <div className="flex justify-between text-sm italic">
                    <span className="text-muted-foreground">Insurance Levy</span>
                    <span>$12.00 / trip</span>
                  </div>
                  <div className="flex justify-between text-sm italic border-t border-white/5 pt-4">
                    <span className="font-bold">Net Margin (Avg)</span>
                    <span className="text-primary font-bold">18.4%</span>
                  </div>
                </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

import { Crown as CrownIcon } from "lucide-react";