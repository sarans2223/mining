"use client"

import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Settings, 
  Bell, 
  Cpu, 
  Globe, 
  Truck as TruckIcon, 
  LayoutDashboard,
  BarChart3,
  ChevronDown,
  Activity,
  Zap,
  Network
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Navbar = () => {
  const [time, setTime] = useState('00:00:00');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-GB', { hour12: false }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="h-16 border-b border-white/5 bg-black/60 backdrop-blur-xl flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-8">
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-secondary animate-pulse" />
            <h1 className="text-lg font-bold tracking-tighter hud-glow-text text-secondary uppercase">
              AHS Digital Twin
            </h1>
          </div>
          <span className="text-[9px] font-bold tracking-[0.3em] text-muted-foreground uppercase opacity-70">
            Mining Automation v4.2
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          <NavButton icon={<LayoutDashboard className="w-4 h-4" />} label="Overview" active />
          <NavButton icon={<TruckIcon className="w-4 h-4" />} label="Fleet" />
          <NavButton icon={<Globe className="w-4 h-4" />} label="Geospatial" />
          <NavButton icon={<BarChart3 className="w-4 h-4" />} label="Analytics" />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden xl:block w-64 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-secondary transition-colors" />
          <Input 
            placeholder="Search Entities..." 
            className="pl-10 h-9 bg-white/5 border-white/10 text-xs focus:ring-1 focus:ring-secondary/50 focus:border-secondary/50 rounded-sm"
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 px-3 py-1.5 bg-secondary/5 border border-secondary/20 rounded-sm">
            <Network className="w-3.5 h-3.5 text-secondary" />
            <div className="flex flex-col">
              <span className="text-[8px] font-bold text-muted-foreground uppercase leading-none">SAT_LINK</span>
              <span className="text-[10px] font-mono text-secondary leading-tight">142.4 Mbps</span>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 bg-white/5 border-white/10 text-[10px] font-bold tracking-widest uppercase hover:bg-secondary/10 hover:border-secondary/50 gap-2">
                <Activity className="w-3 h-3 text-secondary" />
                Fleet Control
                <ChevronDown className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-card/95 backdrop-blur-xl border-white/10">
              <DropdownMenuLabel className="text-[10px] uppercase text-muted-foreground tracking-widest">Global Commands</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem className="text-xs uppercase font-bold hover:bg-secondary/20 cursor-pointer">Pause Fleet Operations</DropdownMenuItem>
              <DropdownMenuItem className="text-xs uppercase font-bold hover:bg-secondary/20 cursor-pointer">Execute Master Re-route</DropdownMenuItem>
              <DropdownMenuItem className="text-xs uppercase font-bold hover:bg-secondary/20 cursor-pointer text-destructive">Emergency Halt All</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="h-8 w-[1px] bg-white/10"></div>

          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse"></div>
              <span className="text-[10px] font-bold text-green-400">SYNC_OK</span>
            </div>
            <span className="text-[9px] font-mono text-muted-foreground">{time}</span>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-secondary hover:bg-white/5 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-primary rounded-full ring-2 ring-background"></span>
            </Button>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-secondary hover:bg-white/5">
              <Settings className="w-4 h-4" />
            </Button>
            <Avatar className="w-8 h-8 border border-white/10 cursor-pointer hover:border-secondary/50 transition-all">
              <AvatarImage src="https://picsum.photos/seed/user1/100/100" />
              <AvatarFallback>OP</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavButton = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <button 
    suppressHydrationWarning
    className={`
      flex items-center gap-2 px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition-all
      ${active 
        ? 'text-secondary border-b-2 border-secondary bg-secondary/10' 
        : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}
    `} 
    type="button"
  >
    {icon}
    {label}
  </button>
);
