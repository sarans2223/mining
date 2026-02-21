import React from 'react';
import { YARD_STATS } from '@/app/lib/mock-data';
import { Progress } from '@/components/ui/progress';

export const KpiRibbon = () => {
  return (
    <div className="grid grid-cols-4 gap-4 p-4 hud-panel border-b border-white/5 bg-black/20">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-end">
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Real-time Filling Status</span>
          <span className="text-sm font-bold hud-glow-text text-secondary">{YARD_STATS.utilization}% COMPLETE</span>
        </div>
        <Progress value={YARD_STATS.utilization} className="h-1 bg-white/5" />
        <div className="flex justify-between text-[9px] text-muted-foreground font-mono">
          <span>0%</span>
          <span>TARGET: 100% (Row 42)</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.05)" strokeWidth="4" fill="transparent" />
            <circle 
              cx="24" cy="24" r="20" 
              stroke="currentColor" 
              strokeWidth="4" 
              fill="transparent" 
              className="text-secondary"
              strokeDasharray={125.6}
              strokeDashoffset={125.6 * (1 - YARD_STATS.utilization / 100)}
            />
          </svg>
          <span className="absolute text-[10px] font-bold hud-glow-text">{YARD_STATS.utilization}%</span>
        </div>
        <div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground block">System Confidence</span>
          <span className="text-sm font-bold text-secondary hud-glow-text tracking-tight uppercase">Nominal Output</span>
        </div>
      </div>

      <div className="flex flex-col justify-center border-x border-white/5 px-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Active Units</span>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-secondary hud-glow-text">{YARD_STATS.activeFleet}</span>
          <span className="text-[10px] text-muted-foreground font-mono">SATELLITE SYNC</span>
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Current Precision Gap</span>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-primary hud-glow-orange">{YARD_STATS.precisionGap}m</span>
          <span className="text-[10px] text-muted-foreground font-mono">RMS ERROR</span>
        </div>
      </div>
    </div>
  );
};
