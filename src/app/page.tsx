"use client"

import React, { useState } from 'react';
import { KpiRibbon } from '@/components/dashboard/KpiRibbon';
import { YardMap } from '@/components/dashboard/YardMap';
import { FleetSidebar } from '@/components/dashboard/FleetSidebar';
import { PerceptionSidebar } from '@/components/dashboard/PerceptionSidebar';
import { NotificationLog } from '@/components/dashboard/NotificationLog';
import { MOCK_TRUCKS } from '@/app/lib/mock-data';

export default function Home() {
  const [trucks] = useState(MOCK_TRUCKS);

  return (
    <main className="flex flex-col h-screen bg-background overflow-hidden selection:bg-secondary selection:text-background">
      {/* Top Header & KPI Ribbon */}
      <div className="flex-none flex flex-col">
        <header className="p-4 border-b border-white/5 bg-black/40 flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tighter hud-glow-text text-secondary uppercase">
              APDDP Fleet Control & Yard Analytics
            </h1>
            <span className="text-[10px] font-bold tracking-[0.4em] text-muted-foreground uppercase opacity-80">
              Command Center v2.5.0 // DUMP_YARD_ALPHA
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <span className="block text-[10px] text-muted-foreground uppercase">System Status</span>
              <span className="text-xs font-bold text-green-400 hud-glow-text">OPERATIONAL</span>
            </div>
            <div className="h-8 w-[1px] bg-white/10"></div>
            <div className="text-right">
              <span className="block text-[10px] text-muted-foreground uppercase">Local Time</span>
              <span className="text-xs font-bold font-mono">14:24:55</span>
            </div>
          </div>
        </header>
        <KpiRibbon />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Perception */}
        <PerceptionSidebar />

        {/* Central Map */}
        <div className="flex-1 relative bg-[#050505] overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://picsum.photos/seed/texture/800/800')] mix-blend-overlay"></div>
          <YardMap trucks={trucks} />
          
          {/* HUD Overlay Markers */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
             <div className="w-32 h-32 border border-secondary/20 rounded-full flex items-center justify-center">
                <div className="w-16 h-16 border border-secondary/40 rounded-full animate-pulse-cyan"></div>
             </div>
          </div>
        </div>

        {/* Right Sidebar: Fleet Status */}
        <FleetSidebar trucks={trucks} />
      </div>

      {/* Bottom Log */}
      <NotificationLog />
    </main>
  );
}
