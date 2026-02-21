import React from 'react';
import { Truck } from '@/app/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Truck as TruckIcon, ArrowRight, Activity, Battery, Gauge } from 'lucide-react';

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
              <div className="flex flex-col">
                <span className="text-xs font-bold text-foreground group-hover:text-secondary transition-colors">{truck.name}</span>
                <span className="text-[9px] text-muted-foreground font-mono">ID: {truck.id}</span>
              </div>
              <Badge variant="outline" className={`text-[9px] uppercase tracking-tighter ${
                truck.status === 'Dumping' ? 'border-primary text-primary' : 
                truck.status === 'Navigating' ? 'border-secondary text-secondary' :
                'border-muted text-muted-foreground'
              }`}>
                {truck.status}
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-3">
               <div className="flex items-center gap-1.5">
                 <Battery className="w-3 h-3 text-muted-foreground" />
                 <span className="text-[9px] font-mono text-muted-foreground">92%</span>
               </div>
               <div className="flex items-center gap-1.5">
                 <Gauge className="w-3 h-3 text-muted-foreground" />
                 <span className="text-[9px] font-mono text-muted-foreground">42 km/h</span>
               </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-muted-foreground" />
                <span className="text-[10px] font-mono text-muted-foreground">Dist: {truck.distanceToSpot}m</span>
              </div>
              <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-secondary/20 rounded-full transition-colors">
                <ArrowRight className="w-3 h-3 text-secondary" />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 mt-auto border-t border-white/5 bg-black/20">
        <div className="text-[10px] text-muted-foreground mb-2 flex justify-between uppercase font-bold">
          <span>Fleet Load</span>
          <span className="text-secondary">84%</span>
        </div>
        <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden mb-4">
          <div className="h-full bg-secondary shadow-[0_0_5px_theme('colors.secondary.DEFAULT')]" style={{ width: '84%' }}></div>
        </div>
        
        <Button variant="outline" className="w-full text-[10px] uppercase tracking-widest h-9 bg-white/5 border-white/10 hover:border-secondary/50">
          View Detailed Fleet Matrix
        </Button>
      </div>
    </div>
  );
};
