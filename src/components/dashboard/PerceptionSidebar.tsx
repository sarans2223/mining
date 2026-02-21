"use client"

import React, { useState, useEffect } from 'react';
import { Eye, Layers, Box } from 'lucide-react';

export const PerceptionSidebar = () => {
  const [points, setPoints] = useState<{ opacity: number; translateY: number }[]>([]);

  useEffect(() => {
    // Generate random point data only on the client to avoid hydration mismatch
    const generatedPoints = Array.from({ length: 96 }).map(() => ({
      opacity: Math.random(),
      translateY: Math.random() * 20,
    }));
    setPoints(generatedPoints);
  }, []);

  return (
    <div className="w-80 h-full hud-panel border-r border-white/5 flex flex-col">
      <div className="p-4 border-b border-white/5">
        <h2 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
          <Eye className="w-4 h-4" />
          Perception Feed
        </h2>
      </div>
      
      <div className="flex-1 p-4 space-y-6">
        {/* Semantic Segmentation */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1">
              <Layers className="w-3 h-3" />
              Semantic View
            </span>
            <span className="text-[9px] font-mono text-secondary">98.2% CONF.</span>
          </div>
          <div className="aspect-video relative rounded-sm overflow-hidden border border-white/10 bg-black">
            <img 
              src="https://picsum.photos/seed/yard1/320/180" 
              alt="Perception Feed" 
              className="w-full h-full object-cover opacity-60 grayscale"
              data-ai-hint="dirt pile"
            />
            {/* AI Mask Overlay */}
            <div className="absolute inset-0 bg-secondary/20 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border-2 border-secondary/50 rounded-full animate-pulse-cyan"></div>
              <div className="absolute top-10 left-10 p-1 bg-secondary text-background text-[8px] font-bold rounded-sm">OBJECT: DIRT_PILE_01</div>
            </div>
          </div>
        </div>

        {/* LiDAR Point Cloud */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1">
              <Box className="w-3 h-3" />
              LiDAR Cloud
            </span>
            <span className="text-[9px] font-mono text-primary">REAL-TIME</span>
          </div>
          <div className="aspect-video relative rounded-sm overflow-hidden border border-white/10 bg-[#0a0a0a]">
             {/* Simulated point cloud */}
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="grid grid-cols-12 grid-rows-8 gap-1 w-full h-full p-2 opacity-30">
                  {points.map((point, i) => (
                    <div 
                      key={i} 
                      className="w-1 h-1 rounded-full bg-secondary"
                      style={{ 
                        opacity: point.opacity,
                        transform: `translateY(${point.translateY}px)`
                      }}
                    ></div>
                  ))}
                </div>
             </div>
             <div className="absolute bottom-2 left-2 text-[8px] text-secondary font-mono bg-black/40 px-1">DEPTH_SCAN: 0.12m RES</div>
          </div>
        </div>

        {/* Dynamic Recalculation Trigger */}
        <div className="pt-4 border-t border-white/5">
           <button className="w-full py-2 px-4 bg-primary/20 hover:bg-primary/30 border border-primary/50 text-primary text-[10px] font-bold uppercase tracking-widest transition-all hud-glow-orange flex items-center justify-center gap-2 rounded-sm">
             Trigger Dynamic Re-Calc
           </button>
           <p className="mt-2 text-[9px] text-muted-foreground text-center italic">
             AI automatically optimizes spots every 60s
           </p>
        </div>
      </div>
    </div>
  );
};
