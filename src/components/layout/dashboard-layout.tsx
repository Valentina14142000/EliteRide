"use client"

import * as React from "react"
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar"
import { 
  LayoutDashboard, 
  Map, 
  Zap, 
  CalendarDays, 
  UserCircle, 
  Settings, 
  CreditCard, 
  Shield, 
  Menu,
  Crown
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navigation = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Intelligent Dispatch", href: "/dispatch", icon: Zap },
  { name: "Live Fleet View", href: "/fleet", icon: Map },
  { name: "Event Suite", href: "/events", icon: CalendarDays },
  { name: "Chauffeur Command", href: "/chauffeur", icon: UserCircle },
]

const administration = [
  { name: "Payments", href: "/payments", icon: CreditCard },
  { name: "Security", href: "/security", icon: Shield },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar className="border-r border-border/50">
          <SidebarHeader className="h-20 flex items-center px-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Crown className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-headline font-bold tracking-tight text-foreground">EliteRide</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="px-4 text-[10px] uppercase tracking-widest text-muted-foreground/60">Operations</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigation.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.name} className="px-4 h-11">
                        <Link href={item.href} className="flex items-center gap-3">
                          <item.icon className={`w-5 h-5 ${pathname === item.href ? 'text-primary' : 'text-muted-foreground'}`} />
                          <span className="font-medium">{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-4">
              <SidebarGroupLabel className="px-4 text-[10px] uppercase tracking-widest text-muted-foreground/60">Administration</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {administration.map((item) => (
                    <SidebarMenuItem key={item.name}>
                      <SidebarMenuButton asChild isActive={pathname === item.href} tooltip={item.name} className="px-4 h-11">
                        <Link href={item.href} className="flex items-center gap-3">
                          <item.icon className="w-5 h-5 text-muted-foreground" />
                          <span className="font-medium">{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-4 border-t border-border/50">
             <div className="flex items-center gap-3 bg-secondary/30 p-3 rounded-lg border border-white/5">
                <div className="w-8 h-8 rounded-full bg-[url('https://picsum.photos/seed/admin/40/40')] bg-cover" />
                <div className="flex flex-col overflow-hidden">
                  <span className="text-xs font-bold truncate">Dispatch Center</span>
                  <span className="text-[10px] text-muted-foreground truncate">Admin Role</span>
                </div>
             </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex-1 overflow-auto">
          <header className="h-20 border-b border-border/50 flex items-center justify-between px-8 bg-background/50 backdrop-blur-sm sticky top-0 z-40">
            <SidebarTrigger className="lg:hidden" />
            <div className="hidden lg:block text-sm text-muted-foreground">
              Market Status: <span className="text-green-500 font-bold">Active</span> • <span className="font-mono">New York, US</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-secondary/50 px-4 py-2 rounded-full border border-white/5 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-mono font-bold">LIVE SYNC</span>
              </div>
              <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-accent transition-colors cursor-pointer">
                <Menu className="w-5 h-5" />
              </div>
            </div>
          </header>
          <main className="p-8 pb-20">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}