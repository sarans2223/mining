"use client"

import React from 'react';
import { 
  Search, 
  Settings, 
  Bell, 
  User, 
  Cpu, 
  Globe, 
  Truck as TruckIcon, 
  LayoutDashboard,
  BarChart3
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export const Navbar = () => {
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
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
              <span className="text-[10px] font-bold text-green-400">SYSTEM_NOMINAL</span>
            </div>
            <span className="text-[9px] font-mono text-muted-foreground">T+04:24:55</span>
          </div>

          <div className="h-8 w-[1px] bg-white/10"></div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-secondary hover:bg-white/5">
              <Bell className="w-4 h-4" />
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
  <button className={`
    flex items-center gap-2 px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition-all
    ${active 
      ? 'text-secondary border-b-2 border-secondary bg-secondary/10' 
      : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}
  `}>
    {icon}
    {label}
  </button>
);
