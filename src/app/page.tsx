"use client"

import React, { useState } from 'react';
import { Navbar } from '@/components/dashboard/Navbar';
import { KpiRibbon } from '@/components/dashboard/KpiRibbon';
import { YardMap } from '@/components/dashboard/YardMap';
import { FleetSidebar } from '@/components/dashboard/FleetSidebar';
import { PerceptionSidebar } from '@/components/dashboard/PerceptionSidebar';
import { NotificationLog } from '@/components/dashboard/NotificationLog';
import { MOCK_TRUCKS } from '@/app/lib/mock-data';

export default function Home() {
  const [trucks] = useState(MOCK_TRUCKS);

  return (
    <main className="flex flex-col h-screen bg-[#050505] overflow-hidden selection:bg-secondary selection:text-background">
      {/* Top Navigation */}
      <Navbar />
      
      {/* KPI Stats Ribbon */}
      <div className="flex-none bg-black/40">
        <KpiRibbon />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Perception & AI Sensors */}
        <PerceptionSidebar />

        {/* Central 3D Map */}
        <div className="flex-1 relative bg-[#020202] overflow-hidden border-x border-white/5">
          {/* Ambient Glows */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-secondary/10 to-transparent pointer-events-none"></div>
          <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(circle_at_center,_var(--secondary)_0%,_transparent_70%)]"></div>
          
          <YardMap trucks={trucks} />
          
          {/* Map Overlay Markers */}
          <div className="absolute top-6 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-black/60 border border-secondary/40 rounded-full backdrop-blur-sm pointer-events-none flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
             <span className="text-[10px] font-bold text-secondary tracking-widest uppercase">Geospatial Polygon Alpha-12 // ACTIVE_SYNC</span>
          </div>
        </div>

        {/* Right Sidebar: Fleet Management */}
        <FleetSidebar trucks={trucks} />
      </div>

      {/* Bottom Telemetry Log */}
      <NotificationLog />
    </main>
  );
}
