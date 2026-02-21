import React from 'react';
import { YARD_STATS } from '@/app/lib/mock-data';
import { Progress } from '@/components/ui/progress';

export const KpiRibbon = () => {
  return (
    <div className="grid grid-cols-4 gap-0 divide-x divide-white/5 border-b border-white/5 bg-black/30">
      <div className="p-4 flex flex-col gap-2 hover:bg-white/5 transition-colors cursor-default">
        <div className="flex justify-between items-end">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Real-time Filling Status</span>
          <span className="text-xs font-bold hud-glow-text text-secondary">{YARD_STATS.utilization}% COMPLETE</span>
        </div>
        <Progress value={YARD_STATS.utilization} className="h-[2px] bg-white/5" />
        <div className="flex justify-between text-[8px] text-muted-foreground font-mono">
          <span>SEC_01</span>
          <span>TARGET: ROW 42</span>
        </div>
      </div>

      <div className="p-4 flex items-center gap-4 hover:bg-white/5 transition-colors cursor-default">
        <div className="relative w-10 h-10 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="20" cy="20" r="16" stroke="rgba(255,255,255,0.05)" strokeWidth="3" fill="transparent" />
            <circle 
              cx="20" cy="20" r="16" 
              stroke="currentColor" 
              strokeWidth="3" 
              fill="transparent" 
              className="text-secondary"
              strokeDasharray={100.48}
              strokeDashoffset={100.48 * (1 - 0.98)}
            />
          </svg>
          <span className="absolute text-[8px] font-bold text-secondary">98%</span>
        </div>
        <div>
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground block">AI Confidence</span>
          <span className="text-[11px] font-bold text-secondary hud-glow-text uppercase">Nominal Output</span>
        </div>
      </div>

      <div className="p-4 flex flex-col justify-center hover:bg-white/5 transition-colors cursor-default">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Active Units</span>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-secondary hud-glow-text">{YARD_STATS.activeFleet}</span>
          <span className="text-[8px] text-muted-foreground font-mono uppercase tracking-tighter">Satellite Sync Active</span>
        </div>
      </div>

      <div className="p-4 flex flex-col justify-center hover:bg-white/5 transition-colors cursor-default">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Precision Gap (RMS)</span>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-primary hud-glow-orange">{YARD_STATS.precisionGap}m</span>
          <span className="text-[8px] text-muted-foreground font-mono uppercase tracking-tighter">Stability: HIGH</span>
        </div>
      </div>
    </div>
  );
};
