import React from 'react';
import { Truck } from '@/app/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Truck as TruckIcon, ArrowRight, Activity } from 'lucide-react';

interface FleetSidebarProps {
  trucks: Truck[];
}

export const FleetSidebar: React.FC<FleetSidebarProps> = ({ trucks }) => {
  return (
    <div className="w-80 h-full hud-panel border-l border-white/5 flex flex-col">
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-widest text-secondary flex items-center gap-2">
          <TruckIcon className="w-4 h-4" />
          Fleet Status
        </h2>
        <span className="text-[10px] font-mono text-muted-foreground">SYNC: ACTIVE</span>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-2">
        {trucks.map(truck => (
          <div key={truck.id} className="p-3 bg-white/5 rounded-sm border border-transparent hover:border-secondary/30 transition-all group">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-foreground group-hover:text-secondary transition-colors">{truck.name}</span>
              <Badge variant="outline" className={`text-[9px] uppercase tracking-tighter ${
                truck.status === 'Dumping' ? 'border-primary text-primary' : 
                truck.status === 'Navigating' ? 'border-secondary text-secondary' :
                'border-muted text-muted-foreground'
              }`}>
                {truck.status}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] font-mono text-muted-foreground">Dist: {truck.distanceToSpot}m</span>
              </div>
              <button className="p-1 hover:bg-secondary/20 rounded-full transition-colors">
                <ArrowRight className="w-3 h-3 text-secondary" />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 mt-auto border-t border-white/5 bg-black/20">
        <div className="text-[10px] text-muted-foreground mb-2 flex justify-between uppercase">
          <span>Fleet Load</span>
          <span>84%</span>
        </div>
        <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
          <div className="h-full bg-secondary shadow-[0_0_5px_theme('colors.secondary.DEFAULT')]" style={{ width: '84%' }}></div>
        </div>
      </div>
    </div>
  );
};
